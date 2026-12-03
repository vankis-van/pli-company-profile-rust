use laravel::http::UploadedFile;
use laravel::storage;

const PUBLIC_PREFIX: &str = "/storage/";

/// Store an uploaded content image on the public disk and return the path the page loads it from.
pub async fn store(image: &UploadedFile) -> laravel::Result<String> {
    let path = image.store("content").disk("public").await?;

    Ok(format!("{PUBLIC_PREFIX}{path}"))
}

/// Delete an image editors uploaded. Bundled default images under `/images` are never touched...
pub async fn discard(url: Option<&str>) -> laravel::Result<()> {
    let Some(path) = url.and_then(|url| url.strip_prefix(PUBLIC_PREFIX)) else {
        return Ok(());
    };

    storage::disk("public")?.delete(path).await
}

/// Work out a record's image after an edit: a new upload wins, otherwise the editor may clear it.
/// The replaced upload is deleted so the disk doesn't fill with orphans...
pub async fn replace(
    current: Option<&str>,
    upload: Option<&UploadedFile>,
    remove: bool,
) -> laravel::Result<Option<String>> {
    let image = match (upload, remove) {
        (Some(file), _) => Some(store(file).await?),
        (None, true) => None,
        (None, false) => return Ok(current.map(str::to_owned)),
    };

    discard(current).await?;

    Ok(image)
}
