from unittest.mock import MagicMock

from fastapi.testclient import TestClient

from main import app
from dep.supabase import get_supabase, get_user
from schemas.user_schema import UserModel


client = TestClient(app)

OWNER = UserModel(
    id="owner-1",
    aud="authenticated",
    created_at="x",
    updated_at="x",
)


def fake_db(deleted_rows):
    db = MagicMock()
    (
        db.table.return_value.delete.return_value
        .eq.return_value.eq.return_value
        .execute.return_value.data
    ) = deleted_rows
    return db


# Acceptance criterion 1:
# A signed-in user can remove their own report.
def test_amber_owner_can_delete_own_report():
    app.dependency_overrides[get_user] = lambda: OWNER
    app.dependency_overrides[get_supabase] = lambda: fake_db(
        [{"id": "item-1", "owner_id": "owner-1"}]
    )

    response = client.delete("/api/items/item-1")

    assert response.status_code == 200
    app.dependency_overrides.clear()


# Acceptance criterion 2:
# A user cannot remove another user's report.
def test_amber_non_owner_cannot_delete_report():
    app.dependency_overrides[get_user] = lambda: OWNER
    app.dependency_overrides[get_supabase] = lambda: fake_db([])

    response = client.delete("/api/items/item-2")

    assert response.status_code == 403
    app.dependency_overrides.clear()
