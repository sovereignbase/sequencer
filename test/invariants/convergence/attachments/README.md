# Attachment convergence

Concurrent List and Text insertions retain their own attachments in every peer.
Range reads, snapshot hydration and deletion preserve the same
value/attachment associations, while earlier snapshots remain unchanged.
