export type CropArea = {
  x: number
  y: number
  width: number
  height: number
}

export async function getCroppedImage(imageSrc: string, pixelCrop: CropArea): Promise<string> {
  const image = await createImage(imageSrc)

  // Limit the output size to avoid huge base64 strings.
  const maxOutputSize = 512
  const scale = Math.min(1, maxOutputSize / Math.max(pixelCrop.width, pixelCrop.height))
  const outputWidth = Math.round(pixelCrop.width * scale)
  const outputHeight = Math.round(pixelCrop.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = outputWidth
  canvas.height = outputHeight
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    throw new Error('Unable to get canvas 2D context')
  }

  ctx.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    outputWidth,
    outputHeight,
  )

  return canvas.toDataURL('image/jpeg', 0.9)
}

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.addEventListener('load', () => resolve(image))
    image.addEventListener('error', (error) => reject(error))
    image.setAttribute('crossOrigin', 'anonymous')
    image.src = url
  })
}
