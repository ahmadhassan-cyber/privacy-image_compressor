const DB_NAME = "privacy-image-compressor";
const DB_VERSION = 1;
const STORE_NAME = "image-transfer";
const TRANSFER_KEY = "converter-to-compressor";

interface StoredImage {
  blob: Blob;
  name: string;
  type: string;
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(
        new Error(
          "Your browser does not support local image transfer."
        )
      );
      return;
    }

    const request = window.indexedDB.open(
      DB_NAME,
      DB_VERSION
    );

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(
        new Error(
          "Unable to access local image storage."
        )
      );
    };
  });
}

export async function storeImageForCompressor(
  file: File
): Promise<void> {
  if (!(file instanceof File)) {
    throw new Error(
      "Invalid image file."
    );
  }

  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readwrite"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    const image: StoredImage = {
      blob: file,
      name: file.name,
      type: file.type,
    };

    store.put(
      image,
      TRANSFER_KEY
    );

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();

      reject(
        new Error(
          "Unable to prepare image for compression."
        )
      );
    };

    transaction.onabort = () => {
      db.close();

      reject(
        new Error(
          "Unable to prepare image for compression."
        )
      );
    };
  });
}

export async function getImageForCompressor(): Promise<File | null> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readonly"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    const request =
      store.get(TRANSFER_KEY);

    request.onsuccess = () => {
      const storedImage =
        request.result as
          | StoredImage
          | undefined;

      db.close();

      if (!storedImage) {
        resolve(null);
        return;
      }

      resolve(
        new File(
          [storedImage.blob],
          storedImage.name,
          {
            type: storedImage.type,
            lastModified: Date.now(),
          }
        )
      );
    };

    request.onerror = () => {
      db.close();

      reject(
        new Error(
          "Unable to retrieve the transferred image."
        )
      );
    };
  });
}

export async function clearTransferredImage(): Promise<void> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readwrite"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    store.delete(TRANSFER_KEY);

    transaction.oncomplete = () => {
      db.close();
      resolve();
    };

    transaction.onerror = () => {
      db.close();

      reject(
        new Error(
          "Unable to clear transferred image."
        )
      );
    };

    transaction.onabort = () => {
      db.close();

      reject(
        new Error(
          "Unable to clear transferred image."
        )
      );
    };
  });
}