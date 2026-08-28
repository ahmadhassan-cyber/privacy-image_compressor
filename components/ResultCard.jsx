"use client";

const ResultCard = ({
  originalFile,
  compressedFile,
  onReset,
}) => {


  const originalURL = URL.createObjectURL(originalFile);
  const compressedURL = URL.createObjectURL(compressedFile);


  const saved =
    100 -
    (compressedFile.size / originalFile.size) * 100;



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
        text-2xl
        font-bold
        text-gray-900
        mb-6
        text-center
      ">
        Compression Completed ✅
      </h2>



      <div className="
        grid
        md:grid-cols-2
        gap-6
      ">


        {/* Original */}

        <div className="
          border
          rounded-xl
          p-4
        ">

          <h3 className="font-semibold mb-3">
            Original
          </h3>


          <img
            src={originalURL}
            className="
              w-full
              h-48
              object-contain
              rounded-lg
              bg-gray-100
            "
          />


          <p className="mt-3 text-gray-700">
            {originalFile.name}
          </p>


          <p className="font-bold text-gray-900">
            {(originalFile.size / 1024).toFixed(2)} KB
          </p>

        </div>



        {/* Compressed */}

        <div className="
          border
          rounded-xl
          p-4
        ">

          <h3 className="font-semibold mb-3">
            Compressed
          </h3>


          <img
            src={compressedURL}
            className="
              w-full
              h-48
              object-contain
              rounded-lg
              bg-gray-100
            "
          />


          <p className="mt-3 text-gray-700">
            {compressedFile.name}
          </p>


          <p className="
            font-bold
            text-blue-600
          ">
            {(compressedFile.size / 1024).toFixed(2)} KB
          </p>

        </div>


      </div>



      <div className="
        mt-6
        bg-blue-50
        rounded-xl
        p-5
        text-center
      ">

        <p className="text-gray-700">
          Saved
        </p>


        <p className="
          text-3xl
          font-bold
          text-blue-600
        ">
          {saved.toFixed(1)}%
        </p>


      </div>




      <a

        href={URL.createObjectURL(compressedFile)}

        download={compressedFile.name}

        className="
          block
          mt-6
          text-center
          bg-blue-600
          hover:bg-blue-700
          text-white
          py-3
          rounded-xl
          font-semibold
        "

      >

        Download Image

      </a>



      <button

        onClick={onReset}

        className="
          mt-3
          w-full
          bg-gray-100
          hover:bg-gray-200
          py-3
          rounded-xl
          font-medium
        "

      >

        Compress Another Image

      </button>



    </div>

  );

};


export default ResultCard;
