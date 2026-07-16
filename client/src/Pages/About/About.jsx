import { Link } from "react-router-dom";
import useTitle from "../../Hooks/useTitle";

const About = () => {
  useTitle("About");
  return (
    <div className="container mx-auto px-5 md:px-0">
      <div className="mt-5 lg:mt-0">
        <div className="md:mx-10">
          <div className="container px- 2xl:mx-auto lg:py-16 lg:px-20 md:py-12 md:px-6 py-9">
            <div className="flex flex-col justify-between gap-8 lg:flex-row">
              <div className="flex flex-col justify-center w-full lg:w-5/12">
                <h1 className="pb-4 text-xl font-bold leading-9 text-gray-800 uppercase lg:text-2xl">
                  About{" "}
                  <span className="ml-3 text-2xl lg:text-4xl text-primary">
                    Wee Enterprise
                  </span>
                </h1>
                <p className="text-base font-normal leading-6 text-gray-600">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Tenetur, inventore. Excepturi, fugiat deserunt? Velit
                  voluptatum fugiat, neque doloribus dolor nesciunt magni
                  aspernatur. Ratione delectus cupiditate pariatur, obcaecati
                  minus officiis expedita asperiores temporibus libero sunt
                  doloremque sapiente aliquid accusamus, quisquam iste veniam?
                  Mollitia soluta suscipit omnis quidem quaerat earum id
                  assumenda aliquid, sed beatae quae, debitis a unde laboriosam
                  exercitationem perspiciatis temporibus, nisi libero voluptatum
                  illo doloribus voluptatibus atque ipsam. Amet minima fugiat
                  architecto, asperiores nobis perspiciatis id assumenda beatae
                  dolore error sapiente itaque vitae quas eos inventore atque?
                  Perspiciatis facere mollitia ex saepe accusantium nostrum
                  alias nulla eaque magni autem.
                </p>
                <Link
                  to="/contact"
                  className="px-5 py-2 mt-5 mr-auto duration-300 rounded-md shadow-lg bg-btnPrimary hover:bg-primary"
                >
                  <button className="text-sm font-semibold text-center text-white uppercase">
                    contact up
                  </button>
                </Link>
              </div>
              <div className="w-full lg:w-8/12">
                <img
                  className="object-fill w-full h-full"
                  src="https://i.ibb.co/0cNJdYw/6555282-2201.jpg"
                  loading="lazy"
                  alt="banner"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 pt-12 lg:flex-row">
              <div className="flex flex-col justify-center w-full lg:w-5/12">
                <h1 className="pb-4 text-xl font-bold leading-9 text-gray-800 uppercase lg:text-3xl">
                  Our Mission
                </h1>
                <p className="text-base font-normal leading-6 text-gray-600">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quas
                  eius ad rerum sed, quisquam aperiam corrupti sapiente aliquid
                  dignissimos esse eos quia, ex libero consequuntur doloribus
                  nam, at consectetur voluptates a porro debitis rem cupiditate
                  ducimus atque. Natus, rem odit.
                </p>
              </div>
              <div className="w-full lg:w-8/12 lg:pt-8">
                <div className="grid grid-cols-1 rounded-md shadow-lg md:grid-cols-4 sm:grid-cols-2 lg:gap-4">
                  <div className="flex flex-col items-center justify-center p-4 pb-6">
                    <img
                      className="hidden md:block"
                      src="https://i.ibb.co/B2HNmZn/2147656693.jpg"
                      loading="lazy"
                      alt="image"
                    />
                    <img
                      className="block md:hidden"
                      src="https://i.ibb.co/B2HNmZn/2147656693.jpg"
                      loading="lazy"
                      alt="image"
                    />
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 pb-6">
                    <img
                      className="hidden md:block"
                      src="https://i.ibb.co/SsHfzY3/2147708170.jpg"
                      loading="lazy"
                      alt="Image"
                    />
                    <img
                      className="block md:hidden"
                      src="https://i.ibb.co/SsHfzY3/2147708170.jpg"
                      loading="lazy"
                      alt="Image"
                    />
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 pb-6">
                    <img
                      className="hidden md:block"
                      src="https://i.ibb.co/B2HNmZn/2147656693.jpg"
                      loading="lazy"
                      alt="image"
                    />
                    <img
                      className="block md:hidden"
                      src="https://i.ibb.co/B2HNmZn/2147656693.jpg"
                      loading="lazy"
                      alt="image"
                    />
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 pb-6">
                    <img
                      className="hidden md:block"
                      src="https://i.ibb.co/SsHfzY3/2147708170.jpg"
                      loading="lazy"
                      alt="Image"
                    />
                    <img
                      className="block md:hidden"
                      src="https://i.ibb.co/SsHfzY3/2147708170.jpg"
                      loading="lazy"
                      alt="Image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container px-4 2xl:mx-auto lg:py-16 lg:px-20 md:py-12 md:px-6 py-9">
            <div className="flex flex-col justify-between gap-8 lg:flex-row">
              <div className="w-full lg:w-8/12">
                <img
                  className="w-full h-full"
                  src="https://i.ibb.co/0cNJdYw/6555282-2201.jpg"
                  loading="lazy"
                  alt="banner"
                />
              </div>
              <div className="flex flex-col justify-center w-full lg:w-5/12">
                <h1 className="pb-4 text-xl font-bold leading-9 text-gray-800 uppercase lg:text-3xl">
                  Our Vision
                </h1>
                <p className="text-base font-normal leading-6 text-gray-600">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Numquam deleniti, laborum quas modi eaque tempore aliquid
                  veritatis, nam architecto, consequatur ex dolores? Incidunt
                  illo tempora cumque beatae, tempore veritatis? Doloribus modi
                  harum saepe mollitia illo quam dolorum. Sed, eos ratione.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        id="features"
        className="relative block px-6 py-10 md:py-20 md:px-10"
      >
        <div className="relative max-w-5xl mx-auto text-center">
          <span className="flex items-center justify-center my-3 font-medium tracking-wider uppercase">
            Why choose us
          </span>
          <h2 className="block w-full text-3xl font-bold sm:text-4xl">
            Build a Website That Your Customers Love
          </h2>
          <p className="w-full max-w-xl mx-auto my-4 font-medium leading-relaxed tracking-wide text-center bg-transparent">
            Our templates allow for maximum customization. No technical skills
            required – our intuitive design tools let you get the job done
            easily.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-10 mx-auto max-w-7xl pt-14 sm:grid-cols-2 lg:grid-cols-3">
          <div className="p-8 text-center rounded-md shadow-lg ">
            <div className="flex items-center justify-center w-12 h-12 mx-auto border rounded-md button-text ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="icon icon-tabler icon-tabler-color-swatch"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                <path d="M19 3h-4a2 2 0 0 0 -2 2v12a4 4 0 0 0 8 0v-12a2 2 0 0 0 -2 -2"></path>
                <path d="M13 7.35l-2 -2a2 2 0 0 0 -2.828 0l-2.828 2.828a2 2 0 0 0 0 2.828l9 9"></path>
                <path d="M7.3 13h-2.3a2 2 0 0 0 -2 2v4a2 2 0 0 0 2 2h12"></path>
                <line x1="17" y1="17" x2="17" y2="17.01"></line>
              </svg>
            </div>
            <h3 className="mt-6 ">Customizable</h3>
            <p className="my-4 mb-0 font-normal leading-relaxed tracking-wide ">
              Tailor your landing page's look and feel, from the color scheme to
              the font size, to the design of the page.
            </p>
          </div>

          <div className="p-8 text-center rounded-md shadow-lg">
            <div className="flex items-center justify-center w-12 h-12 mx-auto border rounded-md button-text ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="icon icon-tabler icon-tabler-bolt"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                <polyline points="13 3 13 10 19 10 11 21 11 14 5 14 13 3"></polyline>
              </svg>
            </div>
            <h3 className="mt-6 ">Fast Performance</h3>
            <p className="my-4 mb-0 font-normal leading-relaxed tracking-wide ">
              We build our templates for speed in mind, for super-fast load
              times so your customers never waver.
            </p>
          </div>

          <div className="p-8 text-center rounded-md shadow-lg">
            <div className="flex items-center justify-center w-12 h-12 mx-auto border rounded-md button-text ">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="icon icon-tabler icon-tabler-tools"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                <path d="M3 21h4l13 -13a1.5 1.5 0 0 0 -4 -4l-13 13v4"></path>
                <line x1="14.5" y1="5.5" x2="18.5" y2="9.5"></line>
                <polyline points="12 8 7 3 3 7 8 12"></polyline>
                <line x1="7" y1="8" x2="5.5" y2="9.5"></line>
                <polyline points="16 12 21 17 17 21 12 16"></polyline>
                <line x1="16" y1="17" x2="14.5" y2="18.5"></line>
              </svg>
            </div>
            <h3 className="mt-6 ">Fully Featured</h3>
            <p className="my-4 mb-0 font-normal leading-relaxed tracking-wide ">
              Everything you need to succeed and launch your landing page, right
              out of the box. No need to install anything else.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 z-0 w-full border-b h-1/3"></div>
        <div className="absolute bottom-0 right-0 z-0 w-full h-1/3"></div>
      </section>
    </div>
  );
};

export default About;
