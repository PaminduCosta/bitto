import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const GreatestBrands = () => {
    const brands = [
        {
            id: 1,
            name: 'Saucony',
            image: '/airpods_hero.png', // Placeholder
            link: '/collections/saucony',
        },
        {
            id: 2,
            name: 'Cleens',
            image: '/heroAirpods.png', // Placeholder
            link: '/collections/cleens',
        },
        {
            id: 3,
            name: 'Reprimo',
            image: '/heroBanner.png', // Placeholder
            link: '/collections/reprimo',
        },
        {
            id: 4,
            name: 'Timberland',
            image: '/airpods_hero_v2.png', // Placeholder
            link: '/collections/timberland',
        },
    ];

    return (
        <section className="w-full px-4 md:px-6 py-8">
            <div className="grid w-full grid-cols-2 gap-2 md:flex transition-all duration-500 ease-in-out group">
                {brands.map((brand) => (
                    <div
                        key={brand.id}
                        className="
            group/image max-md:aspect-[144/136] relative overflow-hidden rounded-2xl
            md:basis-1/4 md:hover:basis-[43%] transition-[flex-basis] duration-500 ease-in-out
            md:h-[clamp(25rem,_25vw,_40rem)]
            md:group-has-[:hover]:[&_img]:scale-100
          "
                    >
                        <Link href={brand.link} className="block size-full">
                            <div className="size-full relative">
                                <Image
                                    src={brand.image}
                                    alt={brand.name}
                                    fill
                                    className="size-full object-cover md:scale-110 md:group-hover/image:!scale-[1.25] md:transition-transform md:duration-500 ease-in-out"
                                />
                            </div>

                            <div className="size-full absolute inset-0 bg-gradient-to-t from-black/50 via-[46%] via-black/30 to-transparent !block z-10 pointer-events-none"></div>

                            <div
                                className="
              absolute p-3 md:p-6 left-0 right-0 w-full z-20 space-y-3 md:space-y-4
              md:max-w-[calc(((100vw_-_7.2rem)_/_100)_*_21)]
               top-0
            "
                            >
                                <button
                                    type="button"
                                    className="w-fit inline-flex justify-center items-center font-medium transition-all duration-200 ease-in-out cursor-pointer no-underline border-0 gap-2 rounded-full lg:hover:shadow-[inset_0_0_0_1px_currentColor] !font-bold !py-2 !px-3 lg:!py-2.5 lg:!px-5 lg:!gap-3 [&_span]:!leading-none max-lg:!text-[1.3rem] max-lg:!min-h-10 text-white"
                                    style={{ background: 'rgba(255, 255, 255, 0.2)' }}
                                >
                                    <span>Shop Now</span>
                                    <span className="size-5 lg:size-6">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="21"
                                            height="21"
                                            viewBox="0 0 21 21"
                                            fill="none"
                                        >
                                            <g id="Icon/Arrow">
                                                <path
                                                    id="Vector 9"
                                                    d="M17.1666 10.7773L17.4613 10.4827L17.7559 10.7773L17.4613 11.072L17.1666 10.7773ZM4.66663 11.194C4.43651 11.194 4.24996 11.0075 4.24996 10.7773C4.24996 10.5472 4.43651 10.3607 4.66663 10.3607V11.194ZM12.4613 5.48272L17.4613 10.4827L16.872 11.072L11.872 6.07197L12.4613 5.48272ZM17.4613 11.072L12.4613 16.072L11.872 15.4827L16.872 10.4827L17.4613 11.072ZM17.1666 11.194H4.66663V10.3607H17.1666V11.194Z"
                                                    fill="currentColor"
                                                ></path>
                                            </g>
                                        </svg>
                                    </span>
                                </button>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default GreatestBrands;
