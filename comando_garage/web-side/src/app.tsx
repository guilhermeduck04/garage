import Title from "/images/title.png";
import { useGarage } from "./hooks/useGarage";
import { useEffect, useMemo, useState } from "react";

import clsx from "clsx";
import { isEnvBrowser } from "./utils/misc";
import { SellVehicleButton } from "./components/modals/sell-vehicle-modal";
import { LendVehicleButton } from "./components/modals/lend-vehicle-modal";
import fetch from "./utils/fetch";

export function App() {
  const [search, setSearch] = useState<string>("");
  const [selection, setSelection] = useState<"special" | "normal" | "favorite" | null>(null);
  const [vehicleSelected, setVehicleSelected] = useState<number>(0);
  const [favoriteVehicles, setFavoriteVehicles] = useState<string[]>(
    JSON.parse(localStorage.getItem("favorited_vehicles") || "[]")
  );
  const [openedDropdown, setOpenedDropdown] = useState<boolean>(false);

  const { vehicles } = useGarage();

  const vehicleFiltered = useMemo(() => {
    return vehicles
      .filter(({ type }) => selection === null || selection === "favorite" || type === selection)
      .filter(({ key }) => selection !== "favorite" || favoriteVehicles.includes(key))
      .filter(({ name }) => name.toLowerCase().includes(search.toLowerCase()));
  }, [vehicles, search, selection, favoriteVehicles]);

  const handleFavoriteVehicle = (plate: string) => {
    if (favoriteVehicles.includes(plate)) {
      setFavoriteVehicles((prevState) => prevState.filter((currentPlate) => currentPlate !== plate));
    } else {
      setFavoriteVehicles((prevState) => [plate, ...prevState]);
    }

    localStorage.setItem("favorited_vehicles", JSON.stringify(favoriteVehicles));
  };

  useEffect(() => {
    setVehicleSelected(0);
  }, [selection]);

  return (
    <div className={clsx("w-screen h-screen p-8", isEnvBrowser() && "bg-zinc-700")}>
      <div className="h-full w-[24.5rem] rounded-[0.625rem] border-[.0625rem] border-white/25 bg-[#0E131A]/15 flex flex-col items-center py-6 gap-4">
        <img src={Title} alt="title" className="w-[19.94138rem] h-[6.22894rem]" />
        <div className="w-[20.375rem] h-10 rounded-lg border-[.0625rem] border-white/20 flex items-center justify-between px-4">
          <div className="flex-1 flex items-center gap-2">
            <svg width=".875rem" height=".875rem" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M10.5 10.5002L13.3 13.3002M0.699997 6.3002C0.699997 7.78541 1.29 9.20979 2.3402 10.26C3.3904 11.3102 4.81478 11.9002 6.3 11.9002C7.78521 11.9002 9.20959 11.3102 10.2598 10.26C11.31 9.20979 11.9 7.78541 11.9 6.3002C11.9 4.81498 11.31 3.3906 10.2598 2.3404C9.20959 1.29019 7.78521 0.700195 6.3 0.700195C4.81478 0.700195 3.3904 1.29019 2.3402 2.3404C1.29 3.3906 0.699997 4.81498 0.699997 6.3002Z"
                stroke="white"
                stroke-opacity="0.4"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            <input
              type="text"
              value={search}
              placeholder="PESQUISAR"
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-xs text-white font-semibold placeholder:text-white/45"
            />
          </div>
          <div
            onClick={() => setOpenedDropdown(!openedDropdown)}
            className="flex items-center justify-between w-[6.875rem] h-[1.375rem] rounded bg-white/5 px-2.5 relative"
          >
            <p className="text-white/65 text-[0.625rem] font-semibold truncate">
              {selection === "favorite"
                ? "FAVORITOS"
                : selection === "normal"
                ? "NORMAIS"
                : selection === "special"
                ? "ESPECIAIS"
                : "TODOS"}
            </p>
            <svg
              className={clsx(openedDropdown && "rotate-180 transition-all duration-300")}
              width=".625rem"
              height=".4375rem"
              viewBox="0 0 10 7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.909094 1.31097L5 5.59668L9.09091 1.31097"
                stroke="white"
                stroke-opacity="0.65"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            {openedDropdown && (
              <div className="bg-[#0E131A]/95 w-full z-20 absolute top-full left-0 rounded-md border-[.0625rem] border-white/10 flex flex-col transition-all duration-300">
                <p
                  onClick={() => setSelection(null)}
                  className="text-white text-xs p-2 hover:bg-white/5 cursor-pointer"
                >
                  Todos
                </p>
                <p
                  onClick={() => setSelection("normal")}
                  className="text-white text-xs p-2 hover:bg-white/5 cursor-pointer"
                >
                  Normais
                </p>
                <p
                  onClick={() => setSelection("special")}
                  className="text-white text-xs p-2 hover:bg-white/5 cursor-pointer"
                >
                  Especiais
                </p>
                <p
                  onClick={() => setSelection("favorite")}
                  className="text-white text-xs p-2 hover:bg-white/5 cursor-pointer"
                >
                  Favoritos
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-2.5 overflow-y-auto">
          {vehicleFiltered?.map((vehicle, index) => (
            <div
              onClick={() => setVehicleSelected(index)}
              className={clsx(
                "w-[20.375rem] h-36 relative rounded-md border-[.0625rem] border-white/5 flex-none p-3 flex flex-col justify-between cursor-pointer",
                vehicleSelected === index && "!border-[#B601FF]"
              )}
              style={{
                background:
                  vehicleSelected === index
                    ? "linear-gradient(246deg, rgba(182, 1, 255, 0.00) 43.74%, rgba(182, 1, 255, 0.30) 111.02%), rgba(36, 7, 48, 0.40)"
                    : "linear-gradient(180deg, rgba(0, 0, 0, 0.00) 55.9%, rgba(0, 0, 0, 0.20) 106.6%), rgba(0, 0, 0, 0.04)",
              }}
            >
              <img
                draggable={false}
                alt={vehicle.name}
                src={vehicle.image_url || "/images/default_vehicle.webp"}
                className="w-[9.625rem] h-[4.75rem] absolute left-1/2 -translate-x-1/2 object-contain"
                onError={(e) => (e.currentTarget.src = "/images/default_vehicle.webp")}
              />
              <div className="w-full flex items-center justify-between">
                <svg
                  width="1.125rem"
                  height="1.125rem"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  onClick={() => handleFavoriteVehicle(vehicle.key)}
                >
                  <path
                    d="M3.4425 18L4.905 11.3447L0 6.86842L6.48 6.27632L9 0L11.52 6.27632L18 6.86842L13.095 11.3447L14.5575 18L9 14.4711L3.4425 18Z"
                    fill={favoriteVehicles.includes(vehicle.key) ? "#B601FF" : "white"}
                    fillOpacity={favoriteVehicles.includes(vehicle.key) ? 1 : 0.3}
                  />
                </svg>
                <div
                  className={clsx(
                    "size-6 rounded-md border-[.0625rem] border-white/40 bg-white/20 flex items-center justify-center hover:border-[#B601FF] hover:bg-[#B601FF] group"
                  )}
                >
                  <svg
                    width=".625rem"
                    height=".875rem"
                    viewBox="0 0 10 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="group-hover:opacity-100 opacity-50 transition-all duration-300"
                  >
                    <path
                      d="M5 6.65C4.5264 6.65 4.0722 6.46563 3.73731 6.13744C3.40242 5.80925 3.21429 5.36413 3.21429 4.9C3.21429 4.43587 3.40242 3.99075 3.73731 3.66256C4.0722 3.33437 4.5264 3.15 5 3.15C5.4736 3.15 5.9278 3.33437 6.26269 3.66256C6.59758 3.99075 6.78571 4.43587 6.78571 4.9C6.78571 5.12981 6.73953 5.35738 6.64979 5.5697C6.56004 5.78202 6.42851 5.97493 6.26269 6.13744C6.09687 6.29994 5.90002 6.42884 5.68336 6.51679C5.46671 6.60473 5.2345 6.65 5 6.65ZM5 0C3.67392 0 2.40215 0.516248 1.46447 1.43518C0.526784 2.3541 0 3.60044 0 4.9C0 8.575 5 14 5 14C5 14 10 8.575 10 4.9C10 3.60044 9.47322 2.3541 8.53553 1.43518C7.59785 0.516248 6.32608 0 5 0Z"
                      fill="white"
                    />
                  </svg>
                </div>
              </div>
              <div className="w-full flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <p className="text-white text-sm font-bold">{vehicle.name}</p>
                  <p className="text-white/65 text-xs font-medium">{vehicle.plate}</p>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-2.5">
                    <svg
                      width=".75rem"
                      height=".8125rem"
                      viewBox="0 0 12 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M0.8 12.1875V2.03125C0.8 1.49253 1.01071 0.975873 1.38579 0.594939C1.76086 0.214006 2.26957 0 2.8 0H6.8C7.33043 0 7.83914 0.214006 8.21421 0.594939C8.58929 0.975873 8.8 1.49253 8.8 2.03125V9.34375C8.8 9.66698 8.92643 9.97698 9.15147 10.2055C9.37652 10.4341 9.68174 10.5625 10 10.5625C10.3183 10.5625 10.6235 10.4341 10.8485 10.2055C11.0736 9.97698 11.2 9.66698 11.2 9.34375V5.82319C11.2 5.55949 11.1158 5.3029 10.96 5.09194L10.08 3.9C10.0163 3.8138 9.98902 3.70546 10.004 3.5988C10.019 3.49214 10.0751 3.3959 10.16 3.33125C10.2449 3.2666 10.3515 3.23885 10.4566 3.25408C10.5616 3.26932 10.6563 3.3263 10.72 3.4125L11.6 4.60444C11.86 4.95544 12 5.38362 12 5.82319V9.34375C12 9.72098 11.8966 10.0908 11.7013 10.4116C11.506 10.7325 11.2266 10.9919 10.8944 11.1606C10.5622 11.3293 10.1903 11.4007 9.82039 11.3668C9.45047 11.3329 9.09714 11.1951 8.8 10.9688V12.1875H9.2C9.30609 12.1875 9.40783 12.2303 9.48284 12.3065C9.55786 12.3827 9.6 12.486 9.6 12.5938C9.6 12.7015 9.55786 12.8048 9.48284 12.881C9.40783 12.9572 9.30609 13 9.2 13H0.4C0.293913 13 0.192172 12.9572 0.117157 12.881C0.0421428 12.8048 0 12.7015 0 12.5938C0 12.486 0.0421428 12.3827 0.117157 12.3065C0.192172 12.2303 0.293913 12.1875 0.4 12.1875H0.8ZM2.8 1.625C2.69391 1.625 2.59217 1.6678 2.51716 1.74399C2.44214 1.82017 2.4 1.92351 2.4 2.03125V4.46875C2.4 4.57649 2.44214 4.67983 2.51716 4.75601C2.59217 4.8322 2.69391 4.875 2.8 4.875H6.8C6.90609 4.875 7.00783 4.8322 7.08284 4.75601C7.15786 4.67983 7.2 4.57649 7.2 4.46875V2.03125C7.2 1.92351 7.15786 1.82017 7.08284 1.74399C7.00783 1.6678 6.90609 1.625 6.8 1.625H2.8Z"
                        fill="white"
                      />
                    </svg>
                    <p className="text-white text-sm font-semibold">
                      Gasolina: <b className="text-white/65 font-bold">{vehicle.fuel}%</b>
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <svg
                      width="1rem"
                      height=".75rem"
                      viewBox="0 0 16 12"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4.36364 0V1.5H6.54545V3H4.36364L2.90909 4.5V6.75H1.45455V4.5H0V10.5H1.45455V8.25H2.90909V10.5H5.09091L6.54545 12H12.3636V9H13.8182V11.25H16V3.75H13.8182V6H12.3636V3H8V1.5H10.1818V0H4.36364Z"
                        fill="white"
                      />
                    </svg>
                    <p className="text-white text-sm font-semibold">
                      Engine: <b className="text-white/65 font-bold">{vehicle.engine}%</b>{" "}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="w-[20.375rem] flex flex-col gap-2.5">
          <div className="w-full flex items-center gap-2.5">
            <button
              onClick={() => fetch("PULL", vehicleFiltered[vehicleSelected])}
              className="flex-1 h-[3.125rem] border-[.0625rem] border-white/15 p-2 rounded-[0.625rem] group hover:border-[#B601FF] transition-all duration-300"
            >
              <div className="size-full bg-white/15 group-hover:bg-[#B601FF] rounded-md flex items-center justify-center text-white text-xs font-semibold transition-all duration-300">
                GUARDAR
              </div>
            </button>
            <button
              onClick={() => fetch("TAKE_OUT", vehicleFiltered[vehicleSelected])}
              className="flex-1 h-[3.125rem] border-[.0625rem] border-white/15 p-2 rounded-[0.625rem] group hover:border-[#B601FF] transition-all duration-300"
            >
              <div className="size-full bg-white/15 group-hover:bg-[#B601FF] rounded-md flex items-center justify-center text-white text-xs font-semibold transition-all duration-300">
                LIBERAR
              </div>
            </button>
          </div>
          <SellVehicleButton vehicle={vehicleFiltered[vehicleSelected]} />
          <LendVehicleButton vehicle={vehicleFiltered[vehicleSelected]} />
        </div>
      </div>
    </div>
  );
}
