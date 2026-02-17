"use client";

import { CircleCheck } from "lucide-react";
import type * as React from "react";

interface FormCardPhotoProps extends React.ComponentProps<"input"> {
  photo: string;
  title: string;
  isSelected: boolean;
}
export default function FormCardPhoto({
  photo,
  title,
  isSelected,
  ...props
}: FormCardPhotoProps) {
  return (
    <div
      className=" relative flex-col justify-between  group w-full flex h-full bg-orange-50 data-[selected=true]:border-lolo border-4 border-transparent hover:border-gray-200 rounded-2xl overflow-hidden"
      data-selected={isSelected}
    >
      <input
        type="radio"
        className="w-full cursor-pointer h-full absolute top-0 left-0 right-0 bottom-0 opacity-0"
        {...props}
      />
      <div>
        <img src={photo} alt="" className="" />
      </div>

      <CircleCheck
        className="stroke-lolo fill-lolo-2 absolute top-4 left-4 group-data-[selected=false]:hidden "
        size={30}
      />

      <h2 className="text-center p-4 text-sm font-semibold uppercase">
        {title}
      </h2>
    </div>
  );
}
