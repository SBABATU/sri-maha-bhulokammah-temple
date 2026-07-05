import Button from "@/components/ui/Button";

export default function Hero() {

    return (

        <section
            className="
                bg-gradient-to-br
                from-blue-900
                to-blue-700
                text-white
                py-32
            "
        >

            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-6
                    text-center
                "
            >

                <h1
                    className="
                        text-6xl
                        font-bold
                    "
                >

                    Sri Maha
                    <br />
                    Bhulokammah
                    <br />
                    Alayamu

                </h1>

                <p
                    className="
                        mt-8
                        text-xl
                        max-w-3xl
                        mx-auto
                        text-blue-100
                    "
                >

                    Serving devotees and the community
                    for more than seventy years.

                </p>

                <div
                    className="
                        mt-12
                        flex
                        justify-center
                        gap-5
                        flex-wrap
                    "
                >

                    <Button>

                        Become a Member

                    </Button>

                    <Button variant="secondary">

                        Member Login

                    </Button>

                </div>

            </div>

        </section>

    );

}