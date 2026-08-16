export async function binarySearchQuality(
  compress: (quality: number) => Promise<Blob>,
  targetBytes: number,
  maxIterations = 15
): Promise<Blob> {

  let low = 0.05;
  let high = 1.0;

  let bestBlob: Blob | null = null;

  for (let i = 0; i < maxIterations; i++) {

    const quality = (low + high) / 2;

    const blob = await compress(quality);

    if (blob.size <= targetBytes) {

      bestBlob = blob;

      // Try higher quality
      low = quality;

    } else {

      // Need more compression
      high = quality;
    }
  }

  // If we found a valid result, return the highest-quality
  // result found under the target.
  if (bestBlob) {
    return bestBlob;
  }

  // No quality level could reach the target.
  // Return the lowest quality result so the caller
  // can reduce resolution and try again.
  return await compress(0.05);
}