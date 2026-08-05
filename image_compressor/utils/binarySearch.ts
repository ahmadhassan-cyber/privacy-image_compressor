export async function binarySearchQuality(
  compress: (quality: number) => Promise<Blob>,
  targetBytes: number,
  maxIterations = 15
): Promise<Blob> {

  let low = 0.1;
  let high = 1.0;

  let bestBlob: Blob | null = null;
  let bestQuality = 0;


  // Phase 1: Binary search
  for (let i = 0; i < maxIterations; i++) {

    const quality = (low + high) / 2;

    const blob = await compress(quality);


    if (blob.size <= targetBytes) {

      // Keep highest quality under target
      if (
        !bestBlob ||
        blob.size > bestBlob.size
      ) {
        bestBlob = blob;
        bestQuality = quality;
      }

      low = quality;

    } else {

      high = quality;

    }
  }


  // Phase 2: Fine tuning around best quality
  if (bestBlob) {

    const start = Math.max(
      0.1,
      bestQuality - 0.05
    );

    const end = Math.min(
      1,
      bestQuality + 0.05
    );


    for (
      let q = start;
      q <= end;
      q += 0.005
    ) {

      const blob = await compress(q);


      if (
        blob.size <= targetBytes &&
        blob.size > bestBlob.size
      ) {

        bestBlob = blob;

      }

    }

  }


  if (!bestBlob) {

    // If impossible to get under target,
    // return lowest quality result
    return await compress(0.1);

  }


  return bestBlob;
}