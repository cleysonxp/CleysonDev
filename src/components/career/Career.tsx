"use client";

import CareerHeader from "./CareerHeader";
import CareerTimeline from "./CareerTimeline";

export default function Career() {
    return (
        <section
            id="carreira"
            className="relative overflow-hidden bg-dark-alt py-32"
        >
            <div className="mx-auto max-w-7xl px-6 lg:px-10">

                <CareerHeader />

                <CareerTimeline />

            </div>
        </section>
    );
}