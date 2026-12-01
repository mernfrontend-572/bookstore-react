import React, { useState } from 'react'
import formatTitle from '../../utils/formetTitle';
import Bitmap from "../../assest/Bitmap.png"
import BookCard from './BookCard';

const BestAndRecomandedBooks = () => {
    const recommendedBooks = [
        { image: Bitmap, title: "The World of\nAbstract Art", category: "Art & Design", price: 25.0 },
        { image: "assest/Bitmap (1).png", title: "Educated :\na Memoir", category: "Education", price: 28.0 },
        { image: "assest/Bitmap (3).png", title: "The Blue\nFlowers Ray...", category: "Novel", price: 19.5 },
        { image: "assest/Bitmap (4).png", title: "There There :\na Novel by TO", category: "Novel", price: 20.0 },
        { image: "assest/Bitmap (6).png", title: "WMNDFL :\nThe Inspiration", category: "Business", price: 23.0 },
        { image: "assest/Bitmap (7).png", title: "Making\nThings Happen", category: "Motivation", price: 23.0 },
        { image: "assest/Bitmap (9).png", title: "Bangla\nBhhot er golpo", category: "Horror", price: 1 },
    ]

    return (
        <section
            class="mx-auto mt-24 grid container gap-[33px] px-4 lg:mt-[150px] grid-cols-1 lg:grid-cols-[748px_359px] xl:px-0">
            {/* RecomandedBooks  */}
            <div>
                <h2 class="font-serif text-[30px] font-semibold leading-10">Recommended Books</h2>

                <div class="mt-9 grid gap-[33px] grid-cols-1 lg:grid-cols-2">
                    {
                        recommendedBooks.map((book) => (
                            <BookCard book={book} />
                        ))
                    }

                </div>

                <a href="#"
                    class="mt-[27px] flex h-[72px] items-center justify-center rounded-lg bg-[#E8F0FB] font-serif text-sm font-bold uppercase tracking-wide text-primary transition hover:bg-[#d8e6fa]">More
                    Recommendations</a>
            </div>

            {/* Best Month  */}
            <div>
                <h2 class="font-serif text-[30px] font-semibold leading-10">Best this Month</h2>

                <div class="mt-9 rounded-lg bg-soft px-6 pt-6">
                    <div id="bestList" class="space-y-9"></div>

                    <div class="mt-7 border-t border-line">
                        <a href="#"
                            class="flex h-[71px] items-center justify-center font-serif text-sm font-bold uppercase tracking-wide text-primary hover:underline">See
                            best books</a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BestAndRecomandedBooks