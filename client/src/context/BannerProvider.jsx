import { createContext, useEffect, useState } from "react";
import Api from "../Axios/api";
import PropTypes from "prop-types";

export const BanProvider = createContext();

const BannerProvider = ({ children }) => {
  const [banners, setBanners] = useState([]);
  const [sidebar, setSidebar] = useState([]);
  const [offer, setOffer] = useState({});
  const [ad1, setAd1] = useState({ url: "", link: "", tags: [] });
  const [ad2, setAd2] = useState({ url: "", link: "", tags: [] });
  const [ad3, setAd3] = useState({ url: "", link: "", tags: [] });
  const [ad4, setAd4] = useState({ url: "", link: "", tags: [] });
  const [ad3Related, setRelatedProducts] = useState([]);
  const [ad4Related, setRelatedAd4Products] = useState([]);
  const [promo, setPromo] = useState([]);
  const [feature, setFeature] = useState([]);
  const [latest, setLatest] = useState([]);
  // banners
  const getBanners = async () => {
  
    try {
      const res = await Api.get("/banner");

      const filtBan = res.data.data.filter((ban) => ban.position === "Banner");
      setBanners(filtBan);
      const filtOffer = res.data.data.filter((ban) => ban.position === "Offer");
      setOffer(filtOffer);
      const filtAd1 = res.data.data.filter((ban) => ban.position === "ad1");
      setAd1({
        url: filtAd1[0].bannerImage[0].secure_url,
        link: filtAd1[0].title,
        tags: filtAd1[0].tags,
      });
      const filtAd2 = res.data.data.filter((ban) => ban.position === "ad2");
      setAd2({
        url: filtAd2[0].bannerImage[0].secure_url,
        link: filtAd2[0].title,
        tags: filtAd2[0].tags,
      });
      const filtAd3 = res.data.data.filter((ban) => ban.position === "ad3");
      setAd3({
        url: filtAd3[0].bannerImage[0].secure_url,
        link: filtAd3[0].title,
        tags: filtAd3[0].tags,
      });
      const filtAd4 = res.data.data.filter((ban) => ban.position === "ad4");
      setAd4({
        url: filtAd4[0].bannerImage[0].secure_url,
        link: filtAd4[0].title,
        tags: filtAd4[0].tags,
      });
    } catch (error) {
      console.error(error);
    }
  };

  // side bar
  const getSidebar = async () => {
    try {
      const res = await Api.get("/sideBar");
      setSidebar(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  // home fix category

  // get related ad3 product
  const getRelatedProduct = async () => {
    try {
      const parts = ad3?.link?.split("/"); // Split the URL by "/"
      const categoryName = parts[5];
      if (categoryName === undefined || categoryName === "") {
        return;
      }

      // console.log(categoryName);
      const res = await Api.get(`/product/${categoryName}?page=1&limit=${8}`);
      // const relatedProducts = res.data.data
      //   ?.map((product) => product?.productList)
      //   ?.flat();

      // Set the state with the extracted related products
      setRelatedProducts(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  // get related ad3 product
  const getRelatedAd4Product = async () => {
    try {
      const parts = ad4?.link?.split("/"); // Split the URL by "/"
      const categoryName = parts[5];
      if (categoryName === undefined || categoryName === "") {
        return;
      }

      const res = await Api.get(`/product/${categoryName}?page=1&limit=${8}`);
      // const relatedProducts = res.data.data
      //   ?.map((product) => product?.productList)
      //   ?.flat();

      // Set the state with the extracted related products
      setRelatedAd4Products(res.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  // best offer
  const getPromo = async () => {
    try {
      const res = await Api.get(
        `product/promo?query=${"Regular"}&page=${1}&limit=${5}`
      );
      setPromo(res.data.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  // feature product based on popularity
  const featurePro = async () => {
    try {
      const res = await Api.get(
        `sideBar/:brandName/:categoryName?orderby=popularity&page=1&limit=5`
      );
      setFeature(res.data.data.displaySideBarCategor);
    } catch (error) {
      console.log(error.message);
    }
  };

  //* latest Product Bases on Tags

  const latestPro = async () => {
    try {
      const res = await Api.get(
        `product/latest?query=LatestProduct&page=1&limit=5`
      );

      setLatest(res.data.data);
    } catch (error) {
      console.error(error.message);
    }
  };

  // effect

  const ban = {
    banners,
    offer,
    ad1,
    ad2,
    ad3,
    ad4,
    sidebar,
    ad3Related,
    ad4Related,
    promo,
    feature,
    latest,
  };

  useEffect(() => {
    getBanners();
    getSidebar();
    getPromo();
    featurePro();
    latestPro();
  }, []);
  useEffect(() => {
    getRelatedProduct();
    getRelatedAd4Product();
  }, [ad3?.link !== "", ad4?.link !== ""]);

  return <BanProvider.Provider value={ban}>{children}</BanProvider.Provider>;
};

BannerProvider.propTypes = {
  children: PropTypes.object,
};
export default BannerProvider;
