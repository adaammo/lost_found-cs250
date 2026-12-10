from unittest.mock import MagicMock
from fastapi.testclient import TestClient
from main import app
from dep.supabase import get_supabase, get_user
from schemas.user_schema import UserModel

client = TestClient(app)
USER = UserModel(id="owner-1", aud="authenticated", created_at="x", updated_at="x")


def fake_db(deleted_rows):
    db = MagicMock()
    # whatever rows the database "deleted" for .delete().eq().eq().execute()
    db.table.return_value.delete.return_value.eq.return_value.eq.return_value.execute.return_value.data = deleted_rows
    return db


# Acceptance criterion 1: A signed-in user can remove a map pin belonging to their own report.
def test_owner_can_delete_own_item():
    app.dependency_overrides[get_user] = lambda: USER
    app.dependency_overrides[get_supabase] = lambda: fake_db([{"id": "item-1"}])
    assert client.delete("/api/items/item-1").status_code == 200
    app.dependency_overrides.clear()


# Acceptance criterion 2: A user cannot remove a map pin belonging to another user.
def test_non_owner_cannot_delete_item():
    app.dependency_overrides[get_user] = lambda: USER
    app.dependency_overrides[get_supabase] = lambda: fake_db([])  # nothing matched, nothing deleted
    assert client.delete("/api/items/item-1").status_code == 403
    app.dependency_overrides.clear()