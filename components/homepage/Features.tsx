import {
    Users,
    Landmark,
    CalendarDays
} from "lucide-react";

export default function Features() {

    const features = [

        {
            icon: Users,
            title: "Membership",
            description:
                "Join our temple family through our online membership system."
        },

        {
            icon: Landmark,
            title: "Temple History",
            description:
                "Discover over seventy years of heritage and devotion."
        },

        {
            icon: CalendarDays,
            title: "Events",
            description:
                "Participate in festivals, poojas and community activities."
        }

    ];

    return (

        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid md:grid-cols-3 gap-10">

                    {features.map((item) => {

                        const Icon = item.icon;

                        return (

                            <div
                                key={item.title}
                                className="
                                    rounded-3xl
                                    shadow-lg
                                    p-10
                                    hover:shadow-2xl
                                    transition
                                "
                            >

                                <Icon
                                    className="
                                        w-14
                                        h-14
                                        text-[#0B3D91]
                                    "
                                />

                                <h2
                                    className="
                                        mt-8
                                        text-2xl
                                        font-bold
                                    "
                                >
                                    {item.title}
                                </h2>

                                <p
                                    className="
                                        mt-5
                                        text-gray-600
                                    "
                                >
                                    {item.description}
                                </p>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>

    );

}