insert into storage.buckets (id, name, public)
values ('invitation-media', 'invitation-media', true)
on conflict (id) do update set public = true;

create policy "Authenticated users can upload invitation media"
on storage.objects for insert
to authenticated
with check (bucket_id = 'invitation-media');

create policy "Authenticated users can update invitation media"
on storage.objects for update
to authenticated
using (bucket_id = 'invitation-media')
with check (bucket_id = 'invitation-media');

create policy "Authenticated users can delete invitation media"
on storage.objects for delete
to authenticated
using (bucket_id = 'invitation-media');
