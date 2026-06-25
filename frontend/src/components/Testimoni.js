function Testimoni({ nama, isi }) {

  return (

    <div
      className="
      bg-white/20
      backdrop-blur
      rounded-3xl
      p-6
      text-white
      "
    >

      <p>
        "{isi}"
      </p>


      <h3
        className="
        mt-5
        font-bold
        "
      >
        - {nama}
      </h3>

    </div>

  );

}


export default Testimoni;

