import * as Dialog from "@radix-ui/react-dialog";
import clsx from "clsx";
import { useRef, useState } from "react";
import { VehicleProps } from "../../hooks/useGarage";
import fetch from "../../utils/fetch";

interface LendVehicleButtonProps {
  vehicle: VehicleProps;
}

export function SellVehicleButton({ vehicle }: LendVehicleButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const inputUserRef = useRef<HTMLInputElement>(null);
  const inputPriceRef = useRef<HTMLInputElement>(null);

  function handleConfirm() {
    if (
      !inputUserRef.current ||
      inputUserRef.current.value.trim() == "" ||
      !inputPriceRef.current ||
      inputPriceRef.current.value.trim() == ""
    )
      return;

    fetch(
      "SELL_VEHICLE",
      {
        vehicle,
        userId: Number(inputUserRef.current?.value),
        price: Number(inputPriceRef.current?.value),
      },
      true
    ).then((response) => {
      if (response) {
        setIsOpen(false);
      }
    });
  }

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>
        <button className="w-full h-[3.125rem] border-[.0625rem] border-white/15 p-2 rounded-[0.625rem] group hover:border-[#B601FF] transition-all duration-300">
          <div className="size-full bg-white/15 group-hover:bg-[#B601FF] rounded-md flex items-center justify-center text-white text-xs font-semibold transition-all duration-300">
            VENDER VEICULO
          </div>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/90 from-primary-400/[0.12] to-primary-400/0" />
        <Dialog.Content className="w-[25.625rem] h-[20.625rem] pt-[3.06rem] pb-8 bg-[#0E131A]/95 fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-between rounded-[0.625rem] border-[.0625rem] border-white/10 focus:outline-none">
          <svg
            className="absolute left-1/2 -translate-x-1/2 -top-8"
            width="3.75rem"
            height="3.75rem"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="0.5" y="0.5" width="59" height="59" rx="9.5" stroke="#B601FF" />
            <rect x="6.42871" y="6.42871" width="47.1429" height="47.1429" rx="8" fill="#B601FF" />
            <g clip-path="url(#clip0_273_146)">
              <path
                d="M41.7254 26.2745L39.934 20.9002C39.6741 20.1177 39.1743 19.4371 38.5055 18.9549C37.8367 18.4727 37.0329 18.2136 36.2084 18.2144H24.2682C23.4437 18.2136 22.6399 18.4727 21.9711 18.9549C21.3023 19.4371 20.8025 20.1177 20.5426 20.9002L18.7512 26.2745C18.2748 26.4738 17.868 26.8095 17.5818 27.2394C17.2957 27.6693 17.1431 28.1741 17.1431 28.6905V35.2382C17.1431 36.2046 17.6721 37.0401 18.4526 37.4945V40.4763C18.4526 40.8236 18.5906 41.1567 18.8361 41.4022C19.0817 41.6478 19.4148 41.7858 19.7621 41.7858H21.0716C21.4189 41.7858 21.752 41.6478 21.9976 41.4022C22.2432 41.1567 22.3812 40.8236 22.3812 40.4763V37.8572H38.0954V40.4763C38.0954 40.8236 38.2334 41.1567 38.479 41.4022C38.7246 41.6478 39.0577 41.7858 39.405 41.7858H40.7145C41.0618 41.7858 41.3949 41.6478 41.6405 41.4022C41.8861 41.1567 42.024 40.8236 42.024 40.4763V37.4945C42.4213 37.2666 42.7515 36.9381 42.9814 36.542C43.2113 36.1459 43.3328 35.6962 43.3335 35.2382V28.6905C43.3335 28.1741 43.1809 27.6693 42.8948 27.2394C42.6086 26.8095 42.2018 26.4738 41.7254 26.2745ZM24.2682 20.8334H36.2071C36.7715 20.8334 37.2718 21.1922 37.4499 21.7291L38.8982 26.0715H21.5784L23.0254 21.7291C23.1123 21.4683 23.2791 21.2414 23.5022 21.0806C23.7252 20.9198 23.9932 20.8333 24.2682 20.8334ZM21.7264 33.9286C21.4684 33.9286 21.2129 33.8776 20.9745 33.7788C20.7361 33.68 20.5196 33.5352 20.3372 33.3527C20.1548 33.1701 20.0101 32.9535 19.9114 32.715C19.8128 32.4766 19.762 32.2211 19.7621 31.963C19.7622 31.705 19.8131 31.4495 19.9119 31.2111C20.0108 30.9728 20.1556 30.7562 20.3381 30.5738C20.5206 30.3914 20.7373 30.2468 20.9757 30.1481C21.2141 30.0494 21.4697 29.9987 21.7277 29.9988C22.2488 29.9989 22.7486 30.2061 23.1169 30.5747C23.4853 30.9434 23.6922 31.4432 23.692 31.9644C23.6918 32.4855 23.4846 32.9852 23.116 33.3536C22.7474 33.722 22.2475 33.9288 21.7264 33.9286ZM38.7502 33.9286C38.4922 33.9286 38.2367 33.8776 37.9983 33.7788C37.7599 33.68 37.5434 33.5352 37.361 33.3527C37.1786 33.1701 37.0339 32.9535 36.9352 32.715C36.8366 32.4766 36.7858 32.2211 36.7859 31.963C36.786 31.705 36.8369 31.4495 36.9357 31.2111C37.0346 30.9728 37.1794 30.7562 37.3619 30.5738C37.5444 30.3914 37.7611 30.2468 37.9995 30.1481C38.2379 30.0494 38.4935 29.9987 38.7515 29.9988C39.2727 29.9989 39.7724 30.2061 40.1407 30.5747C40.5091 30.9434 40.716 31.4432 40.7158 31.9644C40.7156 32.4855 40.5084 32.9852 40.1398 33.3536C39.7712 33.722 39.2713 33.9288 38.7502 33.9286Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_273_146">
                <rect width="26.1905" height="23.5714" fill="white" transform="translate(17.1431 18.2144)" />
              </clipPath>
            </defs>
          </svg>
          <h4 className="text-white font-extrabold text-[1.125rem] uppercase h-[1.875rem] bg-[#B601FF] px-4 rounded-md">
            {vehicle?.name}
          </h4>
          <Dialog.Description className="text-white/70 text-xs text-center font-medium">
            Preencha os campos de quem deseja <br /> vender o veiculo
          </Dialog.Description>
          <div className="flex flex-col items-center gap-2.5">
            <input
              type="number"
              ref={inputUserRef}
              placeholder="Passaporte do comprador"
              className="px-[.88rem] w-[21.375rem] h-[2.125rem] text-white text-xs font-medium placeholder:text-white/25 rounded-md border-[.0625rem] border-white/25 bg-transparent outline-none"
            />
            <input
              type="number"
              ref={inputPriceRef}
              placeholder="Insira o valor"
              className="px-[.88rem] w-[21.375rem] h-[2.125rem] text-white text-xs font-medium placeholder:text-white/25 rounded-md border-[.0625rem] border-white/20 bg-white/5 outline-none"
            />
          </div>
          <button
            onClick={handleConfirm}
            className="w-[21.375rem] h-[2.75rem] border-[.0625rem] border-white/15 p-2 rounded-[0.625rem] group hover:border-[#B601FF] transition-all duration-300"
          >
            <div
              className="size-full bg-white/15 group-hover:bg-[#B601FF] rounded-md flex items-center justify-center text-white text-[0.625rem] font-semibold transition-all duration-300"
              style={{ letterSpacing: "0.075rem" }}
            >
              ACEITAR
            </div>
          </button>
          {/* <div className="w-[21.25rem] flex flex-col gap-2 items-end">
            <input
              ref={inputUserRef}
              type="number"
              min={0}
              className="border-[.0313rem] border-white/25 w-full h-[3.125rem] bg-white/[.08] text-xs leading-[normal] focus:outline-none px-4 rounded-[0.5625rem] text-white placeholder:text-white/60 font-normal"
              placeholder="ID DO JOGADOR"
            />
            <div className="flex items-center gap-2 h-[2.8125rem] w-full">
              <Dialog.Close asChild>
                <button className="uppercase flex-1 h-full rounded-[0.5625rem] bg-white/[.13] grid place-items-center font-bold text-xs leading-[normal] border-[.0313rem] border-white/25 text-white/80">
                  Cancelar
                </button>
              </Dialog.Close>
              <Dialog.Close asChild>
                <button
                  className="flex-1 h-full rounded-[0.5625rem] bg-primary border-[.0625rem] border-primary shadow-primary grid place-items-center font-bold text-xs leading-[normal] text-[#1E1E1E]"
                  onClick={handleConfirm}
                >
                  CONFIRMAR
                </button>
              </Dialog.Close>
            </div>
          </div> */}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
