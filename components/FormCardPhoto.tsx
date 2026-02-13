"use client";

import * as React from "react";
import { CircleCheck } from "lucide-react";

interface FormCardPhotoProps extends React.ComponentProps<"input"> {
  photo: string;
  isSelected: boolean;
}
export default function FormCardPhoto({
  photo,
  isSelected,
  ...props
}: FormCardPhotoProps) {
  return (
    <div
      className=" relative  group w-full h-full bg-gray-100 data-[selected=true]:border-blue-400 border-4 border-transparent hover:border-gray-200 rounded-2xl overflow-hidden"
      data-selected={isSelected}
    >
      <input
        type="radio"
        className="w-full cursor-pointer h-full absolute top-0 left-0 right-0 bottom-0 opacity-0"
        {...props}
      />
      <img src={photo} alt="" className="" />
      <CircleCheck
        className="stroke-blue-500 fill-blue-100 absolute top-4 left-4 group-data-[selected=false]:hidden "
        size={30}
      />
    </div>
  );
}
