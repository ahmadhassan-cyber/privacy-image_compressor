const DB_NAME = "privacy-image-compressor";
const STORE_NAME = "image-transfer";
const TRANSFER_KEY = "converter-to-compressor";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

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
        new Error("Unable to access local image storage.")
      );
    };
  });
}

export async function storeImageForCompressor(
  file: File
): Promise<void> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readwrite"
    );

    const store = transaction.objectStore(
      STORE_NAME
    );

    store.put(
      {
        blob: file,
        name: file.name,
        type: file.type,
      },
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
  });
}

export async function getImageForCompressor(): Promise<File | null> {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readonly"
    );

    const store = transaction.objectStore(
      STORE_NAME
    );

    const request = store.get(TRANSFER_KEY);

    request.onsuccess = () => {
      const data = request.result;

      db.close();

      if (!data) {
        resolve(null);
        return;
      }

      resolve(
        new File(
          [data.blob],
          data.name,
          {
            type: data.type,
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

    const store = transaction.objectStore(
      STORE_NAME
    );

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
  });
}