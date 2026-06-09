revoke execute on function public.rls_auto_enable() from public;
revoke execute on function public.rls_auto_enable() from anon;
revoke execute on function public.rls_auto_enable() from authenticated;

create index if not exists invitations_user_id_idx on public.invitations(user_id);
create index if not exists invitations_template_id_idx on public.invitations(template_id);
create index if not exists invitations_package_id_idx on public.invitations(package_id);
create index if not exists invitations_slug_idx on public.invitations(slug);
create index if not exists orders_user_id_idx on public.orders(user_id);
create index if not exists orders_invitation_id_idx on public.orders(invitation_id);
create index if not exists orders_package_id_idx on public.orders(package_id);
create index if not exists rsvps_invitation_id_idx on public.rsvps(invitation_id);
create index if not exists wishes_invitation_id_idx on public.wishes(invitation_id);
create index if not exists media_assets_invitation_id_idx on public.media_assets(invitation_id);

alter policy "Users can read own profile"
on public.profiles
using ((select auth.uid()) = id);

alter policy "Users can update own profile"
on public.profiles
using ((select auth.uid()) = id)
with check ((select auth.uid()) = id);

alter policy "Users can read own invitations or published invitations"
on public.invitations
using ((select auth.uid()) = user_id or status = 'published');

alter policy "Users can insert own invitations"
on public.invitations
with check ((select auth.uid()) = user_id);

alter policy "Users can update own invitations"
on public.invitations
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

alter policy "Users can read own orders"
on public.orders
using ((select auth.uid()) = user_id);

alter policy "Users can insert own orders"
on public.orders
with check ((select auth.uid()) = user_id);

alter policy "Invitation owners can read RSVPs"
on public.rsvps
using (
  exists (
    select 1 from public.invitations
    where invitations.id = invitation_id
    and invitations.user_id = (select auth.uid())
  )
);
