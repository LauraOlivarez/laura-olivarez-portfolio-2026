// Images for the Thinking page worked example. To swap a "COMING SOON" board
// placeholder for the real image, drop one file named after the step's
// `figure.file` (see unknownExample in content.js) into
// src/assets/images/thinking/ as png, jpg, jpeg or webp. Nothing else to edit.
const files = import.meta.glob('../assets/images/thinking/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
})

const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, ''), url])
)

export function thinkingImage(name) {
  return byName[name] ?? null
}
