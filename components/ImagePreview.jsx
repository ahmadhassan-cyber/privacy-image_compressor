"use client";

import { useEffect, useState } from "react";

const ImagePreview = ({ file }) => {

  const [preview, setPreview] = useState(null);


  useEffect(() => {

    if (!file) return;

    const url = URL.createObjectURL(file);

    setPreview(url);


    return () => {
      URL.revokeObjectURL(url);
    };

  }, [file]);



  if (!file || !preview) {
    return null;
  }



  return (

    <div className="
      mt-8
      bg-white
      rounded-2xl
      shadow-lg
      p-6
      sm:p-8
    ">


      <h2 className="
        text-xl
        font-bold
        text-gray-900
        mb-5
      ">
        Selected Image
      </h2>



      <div className="
        bg-gray-100
        rounded-xl
        p-4
        flex
        justify-center
      ">

        <img

          src={preview}

          alt="Selected image"

          className="
            max-h-80
            w-auto
            rounded-lg
            object-contain
          "

        />

      </div>



      <div className="mt-5 space-y-3">


        <div className="
          flex
          justify-between
          text-gray-700
        ">

          <span>
            File Name
          </span>

          <span className="font-medium truncate ml-4">
            {file.name}
          </span>

        </div>



        <div className="
          flex
          justify-between
          text-gray-700
        ">

          <span>
            Original Size
          </span>

          <span className="font-semibold text-blue-600">

            {(file.size / 1024).toFixed(2)} KB

          </span>

        </div>


      </div>



      <div className="
        mt-6
        bg-blue-50
        text-blue-700
        rounded-xl
        p-4
        text-sm
      ">

        ✓ Ready for compression

        <br />

        Your image will be processed securely.

      </div>



    </div>

  );

};


export default ImagePreview;
