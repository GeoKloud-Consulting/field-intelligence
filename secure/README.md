# GeoKloud Field Intelligence private workspace

This Worker requires the managed authenticated ingress, a DB binding and the FIELD_KEY runtime secret (32 random bytes, base64). Never serve it behind an ingress that accepts identity headers directly from a client. Do not replace the key without migrating saved credentials. Run node test.mjs on Node 24 for isolated permission and connector tests.

Owners can create and edit projects. Use a dedicated API-enabled account with the narrowest available form access. Only use a Kobo asset ID or a SurveyCTO server short name and form ID. Verify seven distinct fields and the duration unit. The server encrypts credentials and mapping with AES-GCM and project-bound associated data. It reads responses transiently and returns only mapped values. Maximum 8 MB, 5000 submissions and 20 pages. Encrypted SurveyCTO forms expose only publishable fields. ISO dates preferred.

Give approved supervisors viewer access to the hosted workspace separately. Each must open it and provide their workspace ID. Assign one exact area per person per project under Supervisors. Supervisors can export and see GPS inside that area. Check that all mapped fields are suitable to share. Revoke to stop subsequent access. Previously viewed and downloaded copies cannot be withdrawn. Replacing or disconnecting the provider clears all assignments.
