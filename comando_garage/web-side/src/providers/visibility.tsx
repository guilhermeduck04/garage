import { Context, createContext, useContext, useEffect, useState } from "react";

import { useNuiEvent } from "../hooks/useNuiEvent";
import { debugData } from "../utils/debugData";
import { useGarage, VehicleProps } from "../hooks/useGarage";
import fetch from "../utils/fetch";
import { isEnvBrowser } from "../utils/misc";

const VisibilityContext = createContext<boolean | null>(null);
export const VisibilityProvider = ({ children }: { children: React.ReactNode }) => {
  const [visible, setVisible] = useState(isEnvBrowser());

  const { update } = useGarage();

  useNuiEvent("open", () => setVisible(true));
  useNuiEvent("close", () => setVisible(false));

  useEffect(() => {
    if (!visible) return;

    fetch<VehicleProps[]>("GET_GARAGE", null, [
      {
        type: "normal",
        key: "adder",
        name: "Truffade Adder",
        category: "Super",
        plate: "ABC1D23",
        image_url: "",
        max_speed: 250,
        agility: 80,
        braking: 90,
        grip: 95,
        fuel: 100,
        engine: 100,
        ipva: true,
        arrested: false,
        service: false,
      },
      {
        type: "normal",
        key: "zentorno",
        name: "Pegassi Zentorno",
        category: "Super",
        plate: "XYZ9K88",
        image_url: "",
        max_speed: 245,
        agility: 85,
        braking: 92,
        grip: 97,
        fuel: 90,
        engine: 95,
        ipva: true,
        arrested: false,
        service: false,
      },
      {
        type: "normal",
        key: "t20",
        name: "Progen T20",
        category: "Super",
        plate: "T20FAST",
        image_url: "",
        max_speed: 242,
        agility: 90,
        braking: 93,
        grip: 98,
        fuel: 95,
        engine: 98,
        ipva: true,
        arrested: false,
        service: false,
      },
      {
        type: "normal",
        key: "elegy",
        name: "Annis Elegy RH8",
        category: "Esportivo",
        plate: "ELG1234",
        image_url: "",
        max_speed: 200,
        agility: 75,
        braking: 85,
        grip: 90,
        fuel: 80,
        engine: 90,
        ipva: false,
        arrested: false,
        service: false,
      },
      {
        type: "normal",
        key: "sultanrs",
        name: "Karin Sultan RS",
        category: "Esportivo",
        plate: "SULT4N",
        image_url: "",
        max_speed: 210,
        agility: 80,
        braking: 88,
        grip: 92,
        fuel: 85,
        engine: 92,
        ipva: true,
        arrested: false,
        service: false,
      },
      {
        type: "special",
        key: "kuruma",
        name: "Karin Kuruma (Blindado)",
        category: "Esportivo",
        plate: "KURUMA1",
        image_url: "",
        max_speed: 180,
        agility: 70,
        braking: 80,
        grip: 85,
        fuel: 80,
        engine: 85,
        ipva: true,
        arrested: false,
        service: false,
      },
      {
        type: "normal",
        key: "dominator",
        name: "Vapid Dominator",
        category: "Muscle",
        plate: "DOMIN8R",
        image_url: "",
        max_speed: 190,
        agility: 65,
        braking: 75,
        grip: 80,
        fuel: 75,
        engine: 80,
        ipva: false,
        arrested: false,
        service: false,
      },
      {
        type: "normal",
        key: "banshee",
        name: "Bravado Banshee",
        category: "Esportivo",
        plate: "B4NSHEE",
        image_url: "",
        max_speed: 210,
        agility: 78,
        braking: 82,
        grip: 88,
        fuel: 85,
        engine: 88,
        ipva: true,
        arrested: false,
        service: false,
      },
      {
        type: "special",
        key: "insurgent",
        name: "HVY Insurgent",
        category: "Off-Road",
        plate: "INSURGT",
        image_url: "",
        max_speed: 130,
        agility: 50,
        braking: 60,
        grip: 70,
        fuel: 100,
        engine: 100,
        ipva: false,
        arrested: false,
        service: false,
      },
      {
        type: "special",
        key: "osiris",
        name: "Pegassi Osiris",
        category: "Super",
        plate: "OS1R1S",
        image_url: "",
        max_speed: 240,
        agility: 88,
        braking: 91,
        grip: 96,
        fuel: 95,
        engine: 97,
        ipva: true,
        arrested: false,
        service: false,
      },
    ]).then((vehicles) => {
      update({
        vehicles: vehicles,
      });
    });
  }, [visible]);

  useEffect(() => {
    if (!visible) return;

    const keyHandler = (e: KeyboardEvent) => {
      if (e.code !== "Escape") return;

      setVisible(false);
      if (!isEnvBrowser()) fetch("CLOSE");
    };

    window.addEventListener("keydown", keyHandler);
    return () => window.removeEventListener("keydown", keyHandler);
  }, [visible]);

  return <VisibilityContext.Provider value={visible}>{visible && children}</VisibilityContext.Provider>;
};

export const useVisibility = () => useContext(VisibilityContext as Context<boolean>);
