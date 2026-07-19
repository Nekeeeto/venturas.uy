# Portal schema setup
#
# Remote project creation for "venturas" was blocked by the Free plan limit
# (2 active projects on the Cumbre org). Options:
#   1. Pause an unused project (Casa Selva / Vesta are already inactive), then
#      create a new "venturas" project in sa-east-1 and link it.
#   2. Upgrade the org, or
#   3. Reuse an existing project only if it is dedicated to Venturas.
#
# Once you have a project:
#   1. Copy .env.local.example → .env.local and fill URL + publishable key
#   2. Apply the migration (SQL editor or `npx supabase link && npx supabase db push`)
#   3. Configure Auth redirect URLs (see .env.local.example)
#   4. Magic-link login once, then:
#        update public.profiles set role = 'admin' where email = '...';
#   5. Optionally invite a client email into public.invites for the demo org
