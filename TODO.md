# TODO: Filter Assets for Department Heads

## Tasks

- [x] Modify `/api/assets/route.ts` GET function to filter assets by department for department_head users
- [x] Ensure the filter uses the user's department ID to restrict asset visibility
- [x] Verify that other user roles (admin, custodian, viewer) continue to see all assets as before
