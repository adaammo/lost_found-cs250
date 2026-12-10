"""Automated tests for the DELETE /api/items/{item_id} endpoint (PR5 feature, Issue #123).

Like the other test files, these replace Supabase (and the logged-in user) with fakes,
so they run in GitHub Actions without real keys.

Each test names the PR5 acceptance criterion (AC) it checks:
  AC1  A signed-in user can remove a map pin belonging to their own report.
  AC2  A user cannot remove a map pin belonging to another user.
  AC3  A removed report no longer appears on the map after refreshing the page.
  AC4  Removing one report does not remove or affect other reports on the map.
"""
import pytest
from fastapi.testclient import TestClient

from main import app
from dep.supabase import get_supabase, get_supabase_public, get_user
from schemas.user_schema import UserModel

OWNER = UserModel(id="user-123", aud="authenticated", created_at="x", updated_at="x")


def make_item(item_id, owner_id="user-123", name="Black Backpack"):
    return {
        "id": item_id,
        "owner_id": owner_id,
        "item_name": name,
        "item_description": "Black Jansport backpack with a blue keychain.",
        "item_type": "lost",
        "image_url": None,
        "longitude": -117.0719,
        "latitude": 32.7757,
        "resolved": False,
        "created_at": "2026-09-22T09:30:00Z",
    }


class FakeResult:
    def __init__(self, data):
        self.data = data


class FakeQuery:
    """Pretends to be supabase.table(...).select()/delete().eq().execute() on a shared in-memory table."""

    def __init__(self, db, table_name):
        self.db = db
        self.table_name = table_name
        self.mode = "select"
        self.filters = []

    def select(self, *args, **kwargs):
        self.mode = "select"
        return self

    def delete(self):
        self.mode = "delete"
        return self

    def eq(self, column, value):
        self.filters.append((column, value))
        return self

    def in_(self, column, values):
        self.filters.append((column, values))
        return self

    def _matches(self, row):
        for column, value in self.filters:
            if isinstance(value, list):
                if row.get(column) not in value:
                    return False
            elif row.get(column) != value:
                return False
        return True

    def execute(self):
        if self.db.fail:
            raise Exception("Simulated database error")
        rows = self.db.tables.get(self.table_name, [])
        matched = [r for r in rows if self._matches(r)]
        if self.mode == "delete":
            if self.db.silent_delete:
                # simulates a delete that quietly removes nothing (e.g. blocked by a database rule)
                return FakeResult([])
            self.db.tables[self.table_name] = [r for r in rows if not self._matches(r)]
        return FakeResult(matched)


class FakeSupabase:
    def __init__(self, items=None, fail=False, silent_delete=False):
        self.tables = {"items": list(items or []), "profiles": []}
        self.fail = fail
        self.silent_delete = silent_delete

    def table(self, name):
        return FakeQuery(self, name)

    @property
    def items(self):
        return self.tables["items"]


client = TestClient(app)


def use_fakes(fake_db, logged_in=True):
    app.dependency_overrides[get_supabase] = lambda: fake_db
    app.dependency_overrides[get_supabase_public] = lambda: fake_db
    if logged_in:
        app.dependency_overrides[get_user] = lambda: OWNER


@pytest.fixture(autouse=True)
def reset_overrides():
    yield
    app.dependency_overrides.clear()


# AC1
def test_owner_can_delete_own_item():
    fake = FakeSupabase(items=[make_item("1")])
    use_fakes(fake)

    response = client.delete("/api/items/1")

    assert response.status_code == 200
    assert fake.items == []


# AC2
def test_non_owner_cannot_delete_someone_elses_item():
    fake = FakeSupabase(items=[make_item("1", owner_id="someone-else")])
    use_fakes(fake)

    response = client.delete("/api/items/1")

    assert response.status_code == 403
    assert len(fake.items) == 1  # still there


# AC3 (Risk 2: deleted reports must not come back after a refresh)
def test_deleted_item_no_longer_returned_by_get_items():
    fake = FakeSupabase(items=[make_item("1")])
    use_fakes(fake)

    assert len(client.get("/api/items").json()["items"]) == 1
    client.delete("/api/items/1")
    after_refresh = client.get("/api/items")

    assert after_refresh.status_code == 200
    assert after_refresh.json()["items"] == []


# AC4 (Risk 1: duplicate reports must be told apart by unique id)
def test_deleting_one_item_does_not_delete_identical_duplicate():
    fake = FakeSupabase(items=[make_item("1"), make_item("2")])  # same name, same description
    use_fakes(fake)

    response = client.delete("/api/items/1")

    assert response.status_code == 200
    assert [row["id"] for row in fake.items] == ["2"]


def test_delete_returns_403_when_item_does_not_exist():
    # the service answers "does not exist or is not yours" with one 403, so a missing item is also a 403
    fake = FakeSupabase(items=[make_item("1")])
    use_fakes(fake)

    response = client.delete("/api/items/does-not-exist")

    assert response.status_code == 403
    assert len(fake.items) == 1


def test_delete_returns_401_without_token():
    use_fakes(FakeSupabase(items=[make_item("1")]), logged_in=False)

    response = client.delete("/api/items/1")

    assert response.status_code == 401


def test_delete_returns_500_when_database_fails():
    use_fakes(FakeSupabase(items=[make_item("1")], fail=True))
    # the service has no try/except, so the error escapes as an unhandled crash.
    # raise_server_exceptions=False lets the test client see the 500 a real user would get.
    no_raise_client = TestClient(app, raise_server_exceptions=False)

    response = no_raise_client.delete("/api/items/1")

    assert response.status_code == 500


# Risk 2: never report success if the row was not actually removed
def test_delete_does_not_report_success_when_nothing_was_actually_removed():
    fake = FakeSupabase(items=[make_item("1")], silent_delete=True)
    use_fakes(fake)

    response = client.delete("/api/items/1")

    assert response.status_code == 403  # an error, never a 200 "ok"
