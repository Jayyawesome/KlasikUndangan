create policy "Users can update own orders"
on public.orders for update
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);
