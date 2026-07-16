import { useEffect, useState } from "react";
import Invoice from "../Invoice/Invoice";
import { useNavigate, useParams } from "react-router-dom";
import Api from "../../Axios/api";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";

const Customer = () => {
  const [myVoice, setVoice] = useState([]);
  const param = useParams();
  const navigate = useNavigate();
  const user = useSelector((state) => state.reduxSlice.user._id);
  const email = useSelector((state) => state.reduxSlice.user.email);

  const getInvoice = async () => {
    try {
      let userId;
      if (!param["*"]) {
        userId = user;
      } else {
        userId = param["*"];
      }
      const res = await Api.get(`/order/${userId}/${email}`);
      setVoice(res.data.data.reverse());
      navigate(`/customer/${userId}`);
    } catch (error) {
      console.log(error);
    }
  };
  // hide customer order
  const hideNow = async (oid) => {
    if (oid === "") {
      return;
    }
    try {
      const res = await Api.patch(`/order/hide/${oid}`);
      console.log(res);

      toast.success("Delete Success");

      const filt = myVoice.filter((item) => item._id !== oid);
      setVoice(filt);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getInvoice();
  }, [user, param["*"], email]);

  return (
    <>
      <div className="container mx-auto mt-10">
        {myVoice?.length > 0 && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 flex-wrap place-items-center xl:place-items-start">
            {myVoice?.map((item) => (
              <div key={item?._id} className="relative">
                <Invoice order={item} />
                <p
                  onClick={() => hideNow(item?._id)}
                  className="text-red-600 font-semibold text-xl absolute top-2 left-8 cursor-pointer print:hidden"
                >
                  X
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Customer;
