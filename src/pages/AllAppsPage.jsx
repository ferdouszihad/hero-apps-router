import { BsApp } from "react-icons/bs";
import { DiVisualstudio } from "react-icons/di";
import { useLoaderData } from "react-router";
import AppCard from "../ui/AppCard";
import { useEffect, useState } from "react";
import LoadingPage from "../ui/LoadingPage";

const AllAppsPage = () => {
  const apps = useLoaderData();
  const [input, setInput] = useState("");
  const [searchedApps, setSearchedApps] = useState(apps);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const result = apps.filter((app) =>
        app.title.toLowerCase().includes(input)
      );
      setSearchedApps([...result]);
      setLoading(false);
    }, 500);
  }, [input, apps]);
  

  return (
    <div>
      <title>All Apps | Hero Apps</title>
      <div className="py-16">
        <h2 className="text-4xl font-bold text-center text-primary flex justify-center gap-3">
          Our All Applications
          <DiVisualstudio size={48} className="text-secondary"></DiVisualstudio>
        </h2>
        <p className="text-center text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      <div className="w-11/12 mx-auto flex flex-col-reverse lg:flex-row gap-5 items-start justify-between lg:items-end mt-10 sticky">
        <h2 className="text-lg  underline  font-bold">
          ({searchedApps.length}) Apps Found
        </h2>
        <div className="">
          <label className="input max-w-[300px] w-[300px] input-secondary ">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
              }}
              className=""
              required
              placeholder="Search Apps "
            />
          </label>
        </div>
      </div>

      {loading ? (
        <LoadingPage></LoadingPage>
      ) : (
        <div className="w-11/12 mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4  my-10 gap-5">
          {searchedApps.length == 0 && (
            <div className="col-span-full text-center py-10 space-y-10">
              <h2 className="text-6xl  font-semibold  opacity-60">
                No Apps Found
              </h2>
              <button onClick={() => setInput("")} className="btn btn-primary">
                Show All Apps
              </button>
            </div>
          )}

          {searchedApps.map((app) => (
            <AppCard key={app.id} app={app}></AppCard>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllAppsPage;
