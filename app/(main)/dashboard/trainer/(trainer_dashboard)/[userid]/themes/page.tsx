"use client";
import { themes } from "@/components/themes/themes";
import { useTheme } from "next-themes";

const ThemesPage = () => {
  const { theme, setTheme } = useTheme();
  //themes will be listed, user will choose theme-item from the list,
  // the user can try the theme on his page, when confirmed, user can use that theme for his dashboard
  return (
    <div className="flex flex-col">
      <div>
        <h2 id="list-of-themes" className="font-bold text-secondary">
          <a href="#list-of-themes" aria-label="Link to heading">
            <span className="heading-anchorlink-icon text-base-content/70 hover:bg-primary/10 size-[1em]  hover:text-primary/50 rounded-field border border-base-content/5 hover:border-primary/20 inline-grid place-content-center hover:shadow-sm hover:shadow-base-200 align-text-bottom me-3 lg:absolute lg:ms-[-1.5em] lg:mt-1 transition-all group">
              <svg
                className="group-hover:scale-100 scale-90 transition-transform"
                fill="currentColor"
                width=".5em"
                height=".5em"
                viewBox="0 0 256 256"
                id="Flat"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M216,148H172V108h44a12,12,0,0,0,0-24H172V40a12,12,0,0,0-24,0V84H108V40a12,12,0,0,0-24,0V84H40a12,12,0,0,0,0,24H84v40H40a12,12,0,0,0,0,24H84v44a12,12,0,0,0,24,0V172h40v44a12,12,0,0,0,24,0V172h44a12,12,0,0,0,0-24Zm-108,0V108h40v40Z"></path>
              </svg>
            </span>
          </a>
          List of Themes
        </h2>
        <p className="text-base-content">Try them:</p>
      </div>

      <div className="py-2 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {themes.map((theme) => (
          <button
            key={theme}
            className={`border-base-content/20 hover:border-base-content/40 rounded-lg border overflow-hidden h-20 sm:h-28 ${theme} cursor-pointer`}
            onClick={() => setTheme(theme)}
          >
            <div className="w-full h-full">
              <div className="grid grid-cols-4 grid-rows-3 h-full">
                <div className="bg-base-200 col-start-1 row-span-2 row-start-1 col-span-2"></div>
                <div className="bg-base-300 col-start-1 row-start-3"></div>
                <div className="bg-base-100 col-start-2 col-span-4 row-start-1 row-span-3 flex flex-col gap-1 p-2">
                  <div className="font-bold text-base-content capitalize">
                    {theme.replace("theme-", "")}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    <div className="bg-primary flex w-5 aspect-square items-center justify-center rounded lg:w-6">
                      <div className="text-primary-content text-sm font-bold">
                        A
                      </div>
                    </div>
                    <div className="bg-secondary flex w-5 aspect-square items-center justify-center rounded lg:w-6">
                      <div className="text-secondary-content text-sm font-bold">
                        A
                      </div>
                    </div>
                    <div className="bg-accent flex w-5 aspect-square items-center justify-center rounded lg:w-6">
                      <div className="text-accent-content text-sm font-bold">
                        A
                      </div>
                    </div>
                    <div className="bg-neutral flex w-5 aspect-square items-center justify-center rounded lg:w-6">
                      <div className="text-neutral-content text-sm font-bold">
                        A
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
export default ThemesPage;

// "use client";
// import { themes } from "@/components/themes/themes";
// import { useTheme } from "next-themes";
// import { useState, useTransition } from "react";

// const ThemesPage = () => {
//   const { theme: activeTheme, setTheme } = useTheme();
//   const [selectedTheme, setSelectedTheme] = useState<string>(
//     activeTheme ?? themes[0]
//   );
//   const [isPending, startTransition] = useTransition();

//   const handleSubmit = async () => {
//     startTransition(async () => {
//       await fetch("/api/user/theme", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ theme: selectedTheme }),
//       });
//       setTheme(selectedTheme);
//     });
//   };

//   return (
//     <div className="flex flex-col">
//       <div>
//         <h2 id="list-of-themes" className="font-bold text-base-content">
//           {/* ...your anchor/heading JSX unchanged... */}
//           List of Themes
//         </h2>
//         <p className="text-base-content">Try them:</p>
//       </div>

//       <div className="py-2 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
//         {themes.map((theme) => (
//           <button
//             key={theme}
//             className={`border-2 rounded-lg border overflow-hidden h-20 sm:h-28 ${theme} ${
//               selectedTheme === theme
//                 ? "border-primary"
//                 : "border-base-content/20 hover:border-base-content/40"
//             }`}
//             onClick={() => {
//               setSelectedTheme(theme);
//               setTheme(theme); // live preview
//             }}
//           >
//             <div className="w-full h-full">
//               <div className="grid grid-cols-4 grid-rows-3 h-full">
//                 <div className="bg-base-200 col-start-1 row-span-2 row-start-1 col-span-2"></div>
//                 <div className="bg-base-300 col-start-1 row-start-3"></div>
//                 <div className="bg-base-100 col-start-2 col-span-4 row-start-1 row-span-3 flex flex-col gap-1 p-2">
//                   <div className="font-bold text-base-content capitalize">
//                     {theme.replace("theme-", "")}
//                   </div>
//                   <div className="flex flex-wrap gap-1">
//                     {["primary", "secondary", "accent", "neutral"].map(
//                       (color) => (
//                         <div
//                           key={color}
//                           className={`bg-${color} flex w-5 aspect-square items-center justify-center rounded lg:w-6`}
//                         >
//                           <div
//                             className={`text-${color}-content text-sm font-bold`}
//                           >
//                             A
//                           </div>
//                         </div>
//                       )
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </button>
//         ))}
//       </div>

//       <div className="mt-4 flex items-center gap-3">
//         <button
//           onClick={handleSubmit}
//           disabled={isPending}
//           className="btn btn-primary"
//         >
//           {isPending ? "Saving..." : "Save Theme"}
//         </button>
//         {selectedTheme && (
//           <span className="text-base-content/60 text-sm capitalize">
//             Selected: {selectedTheme.replace("theme-", "")}
//           </span>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ThemesPage;
