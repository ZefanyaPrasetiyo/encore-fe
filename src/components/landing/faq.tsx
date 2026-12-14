"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlusIcon } from "lucide-react";

const items = [
  {
    id: "1",
    title: "Apa itu Encore?",
    content:
      "Encore adalah platform ticketing konser dan event musik yang memudahkan kamu menemukan dan membeli tiket untuk pertunjukan live favoritmu.",
  },
  {
    id: "2",
    title: "Bagaimana cara beli tiket?",
    content:
      "Jelajahi event yang tersedia, pilih konser yang kamu inginkan, pilih kategori tiket, lalu selesaikan pembayaran secara aman.",
  },
  {
    id: "3",
    title: "Metode pembayaran apa saja?",
    content:
      "Kami menerima berbagai metode pembayaran termasuk kartu kredit, debit, e-wallet, dan transfer bank.",
  },
  {
    id: "4",
    title: "Bagaimana jika event dibatalkan?",
    content:
      "Jika event dibatalkan oleh penyelenggara, tiket kamu akan otomatis direfund sesuai kebijakan yang berlaku.",
  },
  {
    id: "5",
    title: "Apakah tiket bisa ditransfer?",
    content:
      "Ya, kamu dapat mentransfer tiket ke orang lain melalui fitur transfer tiket di akun Encore kamu.",
  },
  {
    id: "6",
    title: "Bagaimana cara cek tiket saya?",
    content:
      "Tiket digital kamu dapat diakses melalui akun Encore atau email konfirmasi yang dikirimkan setelah pembelian.",
  },
  {
    id: "7",
    title: "Ada biaya tambahan?",
    content:
      "Harga tiket sudah termasuk biaya layanan platform. Detail lengkap akan ditampilkan sebelum checkout.",
  },
  {
    id: "8",
    title: "Butuh bantuan lebih lanjut?",
    content:
      "Hubungi tim support kami melalui hello@encore.id atau bagian bantuan di aplikasi. Kami siap membantu.",
  },
];


export function Accordion05() {
  return (
    <section
      id="faq"
      className="w-full bg-[#000000] py-24 text-[#F5EFF7]"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-14 px-6 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

        {/* LEFT: Section Introduction */}
        <div className="flex flex-col justify-between gap-10 lg:sticky lg:top-28 lg:h-fit">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#8F1330]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8F1330]" />
              FAQ & Info
            </span>

            <h2 className="max-w-lg text-5xl font-bold leading-[1.05] tracking-tight text-[#F5EFF7] sm:text-6xl lg:text-7xl">
              Ada
              <br />
              Pertanyaan<span className="text-[#8F1330]">?</span>
            </h2>

            <p className="max-w-sm text-base leading-7 text-[#CBBCD6]">
              Punya pertanyaan sebelum menikmati konser bersama Encore?
              Temukan jawabannya di sini.
            </p>
          </div>

          <div className="border-t border-[#7B5B9E]/50 pt-6">
            <p className="mb-3 text-xs font-mono uppercase tracking-widest text-[#CBBCD6]">
              Masih butuh bantuan?
            </p>

            <a
              href="mailto:hello@encore.id"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5EFF7] transition-colors hover:text-[#8F1330]"
            >
              Hubungi tim Encore
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* RIGHT: Accordion */}
        <div className="w-full">
          <div className="mb-6 flex items-center justify-between border-b border-[#7B5B9E]/50 pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#CBBCD6]">
              Frequently Asked Questions
            </span>
            <span className="text-xs font-mono text-[#8F1330]">
              01 — 08
            </span>
          </div>

          <Accordion
            type="single"
            collapsible
            className="w-full"
          >
            {items.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-b border-[#7B5B9E]/50"
              >
                <AccordionTrigger
                  className="
                    group flex w-full items-center gap-4 py-7
                    text-left hover:no-underline
                    [&>svg]:hidden
                  "
                >
                  <span className="w-7 shrink-0 font-mono text-xs text-[#8F1330]">
                    {item.id.padStart(2, "0")}
                  </span>

                  <span className="
                    flex-1 text-left text-base font-semibold
                    tracking-tight text-[#CBBCD6]
                    transition-colors duration-200
                    group-hover:text-[#F5EFF7]
                    group-data-[state=open]:text-[#F5EFF7]
                    sm:text-lg md:text-xl
                  ">
                    {item.title}
                  </span>

                  <span className="
                    flex h-8 w-8 shrink-0 items-center justify-center
                    rounded-full border border-[#7B5B9E]
                    text-[#CBBCD6]
                    transition-all duration-300
                    group-hover:border-[#8F1330]
                    group-hover:bg-[#8F1330]
                    group-hover:text-[#F5EFF7]
                    group-data-[state=open]:rotate-45
                    group-data-[state=open]:border-[#8F1330]
                    group-data-[state=open]:bg-[#8F1330]
                    group-data-[state=open]:text-[#F5EFF7]
                  ">
                    <PlusIcon className="h-4 w-4" />
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pb-7 pl-11 pr-8">
                  <p className="max-w-xl text-sm leading-7 text-[#CBBCD6]">
                    {item.content}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
