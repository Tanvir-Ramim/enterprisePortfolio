import { useEffect, useState } from "react";
import { RxCross1 } from "react-icons/rx";
import Api from "../../Axios/api";

const ShippingListAndCost = () => {
  const [ship, setship] = useState({});
  const [ware, setWare] = useState([]);
  const [wareId, setWareId] = useState([]);
  const [inputFields, setInputFields] = useState(false);
  const [warehouses, setWarehouses] = useState([]);
  // const wareId = [];
  const [warehouseValues, setWarehouseValues] = useState({
    location: "",
    pickingPrice: "",
  });
  const [isDk, setDk] = useState({
    inDhaka: 0,
    outDhaka: 0,
  });
  const [loading, setLoading] = useState(false);
  //get ship
  const getShip = async () => {
    try {
      const res = await Api.get("/ship");
      setship(res.data.data[0]);
      setWare(res.data.data[0].wareHouse);
    } catch (error) {
      console.log(error);
    }
  };

  const handleInputs = async () => {
    try {
      setLoading(true);
      const res = await Api.patch(`/ship`, {
        data: JSON.stringify(isDk),
        wareHouse: JSON.stringify(warehouses),
        ids: JSON.stringify(wareId),
      });
      setLoading(false);
      getShip();
      setWarehouses([]);
      setWarehouseValues({
        location: "",
        pickingPrice: "",
      });
      setDk({
        inDhaka: 0,
        outDhaka: 0,
      });
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };

  // warehouse values
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setWarehouseValues((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };
  const inDaka = (event) => {
    const { name, value } = event.target;
    setDk((prevValues) => ({
      ...prevValues,
      [name]: value,
    }));
  };
  //effect####
  useEffect(() => {
    getShip();
  }, []);
  //effect end####
  // ## log######
  console.log(warehouses);
  // ## log end######
  return (
    <div className="container mx-auto mt-10">
      <h3 className="text-2xl font-semibold">Shipping cost (Per Kg)</h3>
      <div className="space-y-5">
        <div className="flex gap-10 mt-5">
          <div className="space-y-3 bg-white shadow-lg rounded-md p-4 w-1/2">
            <label className="font-semibold">Inside Dhaka</label>
            <input
              type="number"
              name="inDhaka"
              onChange={inDaka}
              defaultValue={ship?.inDhaka}
              className="p-4 outline-none border-[1px] rounded-md w-full shadow-lg"
              placeholder="Tk"
            />
          </div>
          <div className="space-y-3 bg-white shadow-lg rounded-md p-4 w-1/2">
            <label className="font-semibold">Outside Dhaka</label>
            <input
              type="number"
              name="outDhaka"
              onChange={inDaka}
              defaultValue={ship?.outDhaka}
              className=" p-4 outline-none border-[1px] rounded-md w-full shadow-lg"
              placeholder="Tk"
            />
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-md p-4 w-1/2">
          <div className="flex justify-between">
            <label className="font-semibold ">Warehouses</label>
            <button
              title="Add field"
              onClick={() => {
                setInputFields(!inputFields);
              }}
              className="text-lg bg-gray-800 hover:bg-gray-950 duration-300 text-white rounded-full py-1 px-3 font-semibold"
            >
              +
            </button>
          </div>
          {inputFields && (
            <div className="flex gap-3 items-center mt-3">
              <input
                type="text"
                name="location"
                onChange={handleInputChange}
                placeholder="Enter location"
                className="px-4 py-2  outline-none border-[1px] rounded-md shadow-lg w-1/2 placeholder:text-sm"
              />
              <p>:</p>
              <input
                type="number"
                name="pickingPrice"
                onChange={handleInputChange}
                placeholder="Enter price"
                className="px-4 py-2 outline-none border-[1px] rounded-md shadow-lg w-1/2 placeholder:text-sm"
              />
              <button
                onClick={() => {
                  setWarehouses([...warehouses, warehouseValues]);
                  setWarehouseValues({ location: "", pickingPrice: "" });
                }}
                className="bg-gray-800 hover:bg-gray-950 duration-300 px-3 py-2 rounded-md text-white"
              >
                Add
              </button>
            </div>
          )}
          {warehouses?.length > 0 && (
            <div className="mt-5 space-y-3 w-full">
              <table className="w-full border-[1px]">
                <thead>
                  <tr className="border-b-[1px]">
                    <td className="border-r-[1px] text-center py-1 font-semibold">
                      Location
                    </td>
                    <td className="border-r-[1px] text-center py-1 font-semibold">
                      Cost <span className="text-xs">(Tk.)</span>
                    </td>
                    <td></td>
                  </tr>
                </thead>
                <tbody>
                  {warehouses?.map((warehouse, index) => (
                    <tr key={index} className="border-b-[1px]">
                      <td className="border-r-[1px] text-center py-1 text-sm font-semibold">
                        {warehouse?.location}
                      </td>
                      <td className="border-r-[1px] text-center py-1 text-sm font-semibold">
                        {warehouse?.pickingPrice}
                      </td>
                      <td className="flex justify-center py-1 text-sm font-semibold">
                        <RxCross1
                          onClick={() => {
                            const filtered = warehouses?.filter(
                              (_, id) => id !== index
                            );
                            setWarehouses(filtered);
                          }}
                          className="w-4 h-4 text-red-600 cursor-pointer"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {ware?.length > 0 && ware?.length > 0 && (
            <div className="mt-5 space-y-3 w-full">
              <h3 className="font-medium">Current warehouses</h3>
              <table className="w-full border-[1px]">
                <thead>
                  <tr className="border-b-[1px]">
                    <td className="border-r-[1px] text-center py-1 font-semibold">
                      Location
                    </td>
                    <td className="border-r-[1px] text-center py-1 font-semibold">
                      Cost <span className="text-xs">(Tk.)</span>
                    </td>
                    <td></td>
                  </tr>
                </thead>
                <tbody>
                  {ware?.map((warehouse, index) => (
                    <tr key={index} className="border-b-[1px]">
                      <td className="border-r-[1px] text-center py-1 text-sm font-semibold">
                        {warehouse?.location}
                      </td>
                      <td className="border-r-[1px] text-center py-1 text-sm font-semibold">
                        {warehouse?.pickingPrice}
                      </td>
                      <td className="flex justify-center py-1 text-sm font-semibold">
                        <RxCross1
                          onClick={() => {
                            const filtered = ware?.filter(
                              (ite) => ite?._id !== warehouse?._id
                            );
                            setWare(filtered);
                            // wareId.push(item?._id);
                            setWareId((prevIds) => [
                              ...prevIds,
                              warehouse?._id,
                            ]);
                          }}
                          className="w-4 h-4 text-red-600 cursor-pointer"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <button
          onClick={handleInputs}
          className="border-[1px] py-3 w-1/2 rounded-md font-semibold hover:bg-gradient-to-tl hover:from-purple-700 hover:to-pink-500 hover:text-white shadow-lg mt-5"
        >
          {loading ? "Updating..." : "Update"}
        </button>
      </div>
    </div>
  );
};

export default ShippingListAndCost;
