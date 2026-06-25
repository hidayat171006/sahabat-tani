import { useEffect, useState } from "react";
import axios from "axios";


function ReminderCard() {

  const [reminder, setReminder] = useState([]);


  useEffect(() => {

    fetchReminder();

  }, []);



  const fetchReminder = async () => {

    try {

      const response = await axios.get(
        "http://localhost:5000/api/reminder"
      );

      console.log("DATA REMINDER:", response.data);

      setReminder(response.data);


    } catch(error) {

      console.error(error);

    }

  };



  return (

    <div className="bg-white rounded-xl shadow p-6 mt-8">


      <h2 className="text-2xl font-bold mb-5">
        🔔 Pengingat Pertanian
      </h2>



      {
        reminder.length === 0 ? (

          <p className="text-gray-500">
            Tidak ada pengingat saat ini
          </p>


        ) : (


          <div className="space-y-4">


          {
            reminder.map((item,index)=>(


              <div
                key={index}
                className="border rounded-lg p-4"
              >


                {
                  item.tipe === "panen" && (

                    <>

                    <h3 className="font-bold text-green-700">
                      🌾 Panen Mendatang
                    </h3>

                    <p>
                      {item.nama_lahan}
                    </p>

                    <p>
                       Panen {parseInt(item.sisa_hari)} hari lagi
                    </p>

                    </>

                  )
                }



                {
                  item.tipe === "pupuk" && (

                    <>

                    <h3 className="font-bold text-orange-600">
                      🧪 Stok Pupuk Menipis
                    </h3>

                    <p>
                      {item.nama_lahan}
                    </p>

                    <p>
                        Sisa stok: {parseInt(item.sisa_hari)} {item.satuan}
                    </p>

                    </>

                  )
                }




                {
                  item.tipe === "tanam" && (

                    <>

                    <h3 className="font-bold text-blue-600">
                      🌱 Jadwal Tanam
                    </h3>

                    <p>
                      {item.nama_lahan}
                    </p>

                    <p>
                      Tanam hari ini
                    </p>

                    </>

                  )
                }


              </div>


            ))
          }


          </div>


        )
      }



    </div>

  );


}


export default ReminderCard;