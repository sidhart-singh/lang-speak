import React from "react";
import {
  Icon,
  IconBriefcase,
  IconBulb,
  IconHeart,
  IconMoodSmile,
  IconSchool,
  IconWriting,
} from "@tabler/icons-react";

interface Category {
  icon: Icon;
  label: string;
}

const categories: Category[] = [
  { icon: IconBriefcase, label: "Business" },
  { icon: IconSchool, label: "Education" },
  { icon: IconBulb, label: "Creative" },
  { icon: IconHeart, label: "Health" },
  { icon: IconBriefcase, label: "Business" },
  { icon: IconWriting, label: "Journaling" },
  { icon: IconMoodSmile, label: "Communication" },
];

const CategoryLinks: React.FC = () => {
  return (
    <div className="mt-10 flex-col items-center justify-center mb-5">
      {categories.map(({ icon: Icon, label }: Category) => (
        <div
          key={label}
          className="m-1 py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 shadow-sm hover:bg-gray-50 diabled:opacity-50 disabled:pointer-events-none bg-neutral-900 text-white"
        >
          <Icon size={40} />
          <p className="text-2xl">{label}</p>
        </div>
      ))}
    </div>
  );
};

export default CategoryLinks;
