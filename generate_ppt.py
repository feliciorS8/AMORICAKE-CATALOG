import sys
import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_amori_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333) # 16:9 Widescreen
    prs.slide_height = Inches(7.5)

    # Theme Colors
    COLOR_BG = RGBColor(255, 248, 249)        # Creamy Pinkish White
    COLOR_PRIMARY = RGBColor(232, 80, 114)     # Rose Strawberry Pink
    COLOR_PRIMARY_DARK = RGBColor(190, 45, 78) # Deep Rose
    COLOR_TEXT_MAIN = RGBColor(45, 31, 35)     # Dark Chocolate
    COLOR_TEXT_MUTED = RGBColor(120, 100, 106) # Muted Text
    COLOR_CARD_BG = RGBColor(255, 255, 255)    # Pure White
    COLOR_BORDER = RGBColor(255, 228, 236)     # Soft Border
    COLOR_ACCENT = RGBColor(37, 211, 102)      # WhatsApp Green

    blank_layout = prs.slide_layouts[6]

    def set_slide_background(slide, color):
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
        bg.fill.solid()
        bg.fill.fore_color.rgb = color
        bg.line.fill.background()
        return bg

    def add_card(slide, left, top, width, height, bg_color=COLOR_CARD_BG, border_color=COLOR_BORDER):
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
        card.fill.solid()
        card.fill.fore_color.rgb = bg_color
        if border_color:
            card.line.color.rgb = border_color
            card.line.width = Pt(1.5)
        else:
            card.line.fill.background()
        return card

    def add_header(slide, title_text, category_text="UTS PRAKTIKUM DESAIN SISTEM"):
        # Header Badge
        cat_box = slide.shapes.add_textbox(Inches(0.9), Inches(0.55), Inches(11.5), Inches(0.4))
        tf_c = cat_box.text_frame
        tf_c.word_wrap = True
        p_c = tf_c.paragraphs[0]
        p_c.text = category_text.upper()
        p_c.font.size = Pt(11)
        p_c.font.bold = True
        p_c.font.color.rgb = COLOR_PRIMARY

        # Header Title
        title_box = slide.shapes.add_textbox(Inches(0.9), Inches(0.85), Inches(11.5), Inches(0.8))
        tf_t = title_box.text_frame
        tf_t.word_wrap = True
        p_t = tf_t.paragraphs[0]
        p_t.text = title_text
        p_t.font.size = Pt(26)
        p_t.font.bold = True
        p_t.font.color.rgb = COLOR_TEXT_MAIN

    # =========================================================================
    # SLIDE 1: COVER
    # =========================================================================
    s1 = prs.slides.add_slide(blank_layout)
    set_slide_background(s1, COLOR_BG)

    # Accent decorative banner
    accent = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.9), Inches(1.2), Inches(11.533), Inches(5.1))
    accent.fill.solid()
    accent.fill.fore_color.rgb = COLOR_CARD_BG
    accent.line.color.rgb = COLOR_BORDER
    accent.line.width = Pt(2)

    # Title box
    tbox = s1.shapes.add_textbox(Inches(1.5), Inches(1.8), Inches(10.3), Inches(3.8))
    tf1 = tbox.text_frame
    tf1.word_wrap = True

    p0 = tf1.paragraphs[0]
    p0.text = "🍰 AMORI CAKE — MINI DESIGN SYSTEM"
    p0.font.size = Pt(15)
    p0.font.bold = True
    p0.font.color.rgb = COLOR_PRIMARY
    p0.space_after = Pt(14)

    p1 = tf1.add_paragraph()
    p1.text = "Perancangan & Implementasi Mini Design System Berbasis Komponen pada Next.js"
    p1.font.size = Pt(32)
    p1.font.bold = True
    p1.font.color.rgb = COLOR_TEXT_MAIN
    p1.space_after = Pt(18)

    p2 = tf1.add_paragraph()
    p2.text = "Studi Kasus: E-Commerce UMKM Toko Kue Artisan Modern (BEM Methodology)"
    p2.font.size = Pt(17)
    p2.font.color.rgb = COLOR_TEXT_MUTED
    p2.space_after = Pt(28)

    p3 = tf1.add_paragraph()
    p3.text = "Mata Kuliah: Praktikum Desain Sistem | Ujian Tengah Semester (UTS)"
    p3.font.size = Pt(13)
    p3.font.bold = True
    p3.font.color.rgb = COLOR_PRIMARY_DARK

    # =========================================================================
    # SLIDE 2: KONTEKS BISNIS & MASALAH
    # =========================================================================
    s2 = prs.slides.add_slide(blank_layout)
    set_slide_background(s2, COLOR_BG)
    add_header(s2, "Konteks Aplikasi & Latar Belakang Bisnis")

    # Card 1: Profil UMKM
    add_card(s2, Inches(0.9), Inches(1.8), Inches(3.6), Inches(4.8))
    tb = s2.shapes.add_textbox(Inches(1.15), Inches(2.0), Inches(3.1), Inches(4.3))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "🏪 Profil AMORI Cake"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_PRIMARY
    p.space_after = Pt(12)

    bullets1 = [
      "UMKM bakery yang menyajikan kue artisan modern: Tart Cake, Fudgy Brownies, Cheese Cake, Bento Cake, Cinnamon Roll, dan Donat.",
      "Menonjolkan cita rasa premium berbahan alami dengan estetika visual yang cantik (*appetizing*).",
      "Kebutuhan pemesanan instan via WhatsApp untuk customer fast-response."
    ]
    for b in bullets1:
        p = tf.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_TEXT_MAIN
        p.space_after = Pt(8)

    # Card 2: Permasalahan UI
    add_card(s2, Inches(4.85), Inches(1.8), Inches(3.6), Inches(4.8))
    tb = s2.shapes.add_textbox(Inches(5.1), Inches(2.0), Inches(3.1), Inches(4.3))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "🎯 Tantangan Desain"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_PRIMARY
    p.space_after = Pt(12)

    bullets2 = [
      "Ketidakkonsistenan antarmuka toko kue online tradisional (warna acak, ukuran tombol berbeda-beda).",
      "Kode styling yang sulit dirawat (spaghetti CSS) akibat tidak adanya konvensi penamaan standar.",
      "Tampilan mobile web yang sering rusak atau tidak touch-friendly saat dibuka di smartphone."
    ]
    for b in bullets2:
        p = tf.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_TEXT_MAIN
        p.space_after = Pt(8)

    # Card 3: Solusi Mini Design System
    add_card(s2, Inches(8.8), Inches(1.8), Inches(3.6), Inches(4.8))
    tb = s2.shapes.add_textbox(Inches(9.05), Inches(2.0), Inches(3.1), Inches(4.3))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "✨ Solusi yang Dibangun"
    p.font.size = Pt(18)
    p.font.bold = True
    p.font.color.rgb = COLOR_PRIMARY
    p.space_after = Pt(12)

    bullets3 = [
      "Membuat Design Tokens terpusat (palet warna pastel-warm chocolate, tipografi, radius).",
      "Membangun komponen UI yang reusable menggunakan arsitektur BEM (Block Element Modifier).",
      "Implementasi tata letak responsif desktop & mobile berbasis Next.js dan CSS Modules."
    ]
    for b in bullets3:
        p = tf.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_TEXT_MAIN
        p.space_after = Pt(8)

    # =========================================================================
    # SLIDE 3: DESIGN TOKENS
    # =========================================================================
    s3 = prs.slides.add_slide(blank_layout)
    set_slide_background(s3, COLOR_BG)
    add_header(s3, "Design Tokens Dasar (Warna, Tipografi & Spacing)")

    # Box 1: Colors
    add_card(s3, Inches(0.9), Inches(1.8), Inches(5.6), Inches(4.8))
    tb = s3.shapes.add_textbox(Inches(1.2), Inches(2.0), Inches(5.0), Inches(4.3))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "🎨 Palet Warna (Pinky-White & Warm Chocolate)"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = COLOR_PRIMARY
    p.space_after = Pt(10)

    color_items = [
      ("Primary Pink (#E85072)", "Aksen utama, tombol CTA, dan logo brand"),
      ("Soft Blush (#FFF0F3)", "Latar badge, status chip, dan hover button"),
      ("Surface White (#FFFFFF)", "Latar kartu produk dan panel pop-up"),
      ("Creamy Base (#FFF8F9)", "Warna latar belakang halaman yang hangat"),
      ("Dark Chocolate (#2D1F23)", "Teks utama (kontras tinggi, lolos WCAG AA)"),
      ("WhatsApp Green (#25D366)", "Tombol aksi pesan langsung via WhatsApp"),
    ]
    for name, desc in color_items:
        p = tf.add_paragraph()
        p.text = f"• {name}: {desc}"
        p.font.size = Pt(12)
        p.font.color.rgb = COLOR_TEXT_MAIN
        p.space_after = Pt(6)

    # Box 2: Typography & Spacing
    add_card(s3, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8))
    tb = s3.shapes.add_textbox(Inches(7.1), Inches(2.0), Inches(5.0), Inches(4.3))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "📐 Tipografi & Skala Spacing"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = COLOR_PRIMARY
    p.space_after = Pt(10)

    typo_items = [
      ("Primary Font", "Plus Jakarta Sans (Sans-serif modern, geometris & clean)"),
      ("Display Font", "Playfair Display (Serif elegan untuk headline hero)"),
      ("Font Scale", "xs(12px), sm(14px), base(16px), lg(18px), xl(20px), 3xl(32px)"),
      ("Spacing Scale", "4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px, 64px"),
      ("Border Radius", "sm(8px), md(14px), lg(20px), full(9999px / pill)"),
      ("Shadow Tokens", "Ambient rose shadow (0 8px 24px rgba(232,80,114,0.12))"),
    ]
    for name, desc in typo_items:
        p = tf.add_paragraph()
        p.text = f"• {name}: {desc}"
        p.font.size = Pt(12)
        p.font.color.rgb = COLOR_TEXT_MAIN
        p.space_after = Pt(6)

    # =========================================================================
    # SLIDE 4: ARSITEKTUR BEM & KOMPONEN
    # =========================================================================
    s4 = prs.slides.add_slide(blank_layout)
    set_slide_background(s4, COLOR_BG)
    add_header(s4, "Penerapan Metodologi BEM pada Komponen UI Reusable")

    # 4 Cards of Components
    comp_data = [
      ("1. Button (.amori-btn)", "Atoms", [
        "Elements: __icon, __text, __spinner",
        "Modifiers: --primary, --secondary, --outline, --whatsapp, --sm, --lg",
        "Props: variant, size, fullWidth, href"
      ]),
      ("2. Badge (.amori-badge)", "Atoms", [
        "Elements: __dot, __text",
        "Modifiers: --bestseller, --trending, --new, --discount, --sm, --md",
        "Props: variant, size, showDot"
      ]),
      ("3. ProductCard (.amori-card)", "Molecules", [
        "Elements: __media, __badge-slot, __title, __price, __actions",
        "Modifiers: --featured, --compact",
        "Props: product, onDetail, onOrderWA"
      ]),
      ("4. Modal Detail (.amori-modal)", "Organisms", [
        "Elements: __backdrop, __card, __close, __media, __body, __actions",
        "Modifiers: --open",
        "Props: isOpen, product, onClose"
      ]),
    ]

    coords = [
      (Inches(0.9), Inches(1.8)),
      (Inches(6.8), Inches(1.8)),
      (Inches(0.9), Inches(4.3)),
      (Inches(6.8), Inches(4.3)),
    ]

    for idx, (title, level, items) in enumerate(comp_data):
        x, y = coords[idx]
        add_card(s4, x, y, Inches(5.6), Inches(2.3))
        tb = s4.shapes.add_textbox(x + Inches(0.2), y + Inches(0.15), Inches(5.2), Inches(2.0))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = f"{title} [{level}]"
        p.font.size = Pt(14)
        p.font.bold = True
        p.font.color.rgb = COLOR_PRIMARY
        p.space_after = Pt(4)

        for item in items:
            p = tf.add_paragraph()
            p.text = "• " + item
            p.font.size = Pt(11.5)
            p.font.color.rgb = COLOR_TEXT_MAIN

    # =========================================================================
    # SLIDE 5: FITUR UTAMA & INTERAKSI
    # =========================================================================
    s5 = prs.slides.add_slide(blank_layout)
    set_slide_background(s5, COLOR_BG)
    add_header(s5, "Fitur Unggulan Sistem & Alur Pemesanan")

    features = [
      ("✨ Mega-Dropdown Filter Kategori", "Menu 'Cakes ▾' di navbar dapat di-hover dan di-klik untuk membuka pilihan kue (Cheese Cake, Fudgy Brownies, Tart, Bento Cake, Cinnamon Roll, Donat). Saat diklik, katalog di bawah otomatis memfilter produk."),
      ("🔍 Real-time Search & Filter Kategori", "Pencarian nama kue secara real-time via input rounded BEM pill dan tab filter kategori instan tanpa reload halaman."),
      ("📱 Pop-up Modal Detail Produk", "Setiap produk memiliki tombol 'Detail' (atau klik pada foto/judul) yang membuka dialog pop-up dengan gambar besar, deskripsi lengkap, rating ulasan, dan tombol beli."),
      ("💬 Direct WhatsApp Order Integration", "Tombol aksi 'Pesan WA' langsung membuka aplikasi WhatsApp / WA Web dengan format pesan pesanan otomatis: Nama menu, kategori, dan harga terisi rapi."),
    ]

    for idx, (ftitle, fdesc) in enumerate(features):
        top_y = Inches(1.8 + idx * 1.25)
        add_card(s5, Inches(0.9), top_y, Inches(11.533), Inches(1.1))
        tb = s5.shapes.add_textbox(Inches(1.15), top_y + Inches(0.1), Inches(11.0), Inches(0.9))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = ftitle
        p.font.size = Pt(15)
        p.font.bold = True
        p.font.color.rgb = COLOR_PRIMARY
        p.space_after = Pt(2)

        p2 = tf.add_paragraph()
        p2.text = fdesc
        p2.font.size = Pt(12)
        p2.font.color.rgb = COLOR_TEXT_MAIN

    # =========================================================================
    # SLIDE 6: PENGUJIAN RESPONSIFITAS
    # =========================================================================
    s6 = prs.slides.add_slide(blank_layout)
    set_slide_background(s6, COLOR_BG)
    add_header(s6, "Pengujian Responsivitas Layout (Desktop vs Mobile)")

    # Desktop Column
    add_card(s6, Inches(0.9), Inches(1.8), Inches(5.6), Inches(4.8))
    tb = s6.shapes.add_textbox(Inches(1.2), Inches(2.0), Inches(5.0), Inches(4.3))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "🖥️ Tampilan Desktop (> 1024px)"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = COLOR_PRIMARY
    p.space_after = Pt(12)

    d_items = [
      "Layout Grid 4 Kolom untuk Best Sellers dan 5 Kolom untuk Trending Bento Cakes.",
      "Navigasi horizontal penuh dengan Mega-Dropdown dua kolom yang interaktif.",
      "Hero banner 2 kolom seimbang (Copywriting & Call to action di kiri, Foto kue + stamp delivery melayang di kanan).",
      "Hover effects dinamis (card elevation, button translateY, border glow)."
    ]
    for item in d_items:
        p = tf.add_paragraph()
        p.text = "✔ " + item
        p.font.size = Pt(12.5)
        p.font.color.rgb = COLOR_TEXT_MAIN
        p.space_after = Pt(8)

    # Mobile Column
    add_card(s6, Inches(6.8), Inches(1.8), Inches(5.6), Inches(4.8))
    tb = s6.shapes.add_textbox(Inches(7.1), Inches(2.0), Inches(5.0), Inches(4.3))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = "📱 Tampilan Mobile Screen (<= 768px)"
    p.font.size = Pt(17)
    p.font.bold = True
    p.font.color.rgb = COLOR_PRIMARY
    p.space_after = Pt(12)

    m_items = [
      "Layout Grid otomatis beradaptasi menjadi 1–2 kolom kartu yang proporsional.",
      "Navbar berganti menjadi Mobile Hamburger Drawer dengan tombol aksi full-width.",
      "Kategori menu kue langsung tersaji di drawer samping agar sekali sentuh langsung aktif.",
      "Modal detail produk menyesuaikan tinggi layar HP (max 94vh) dengan scroll mulus."
    ]
    for item in m_items:
        p = tf.add_paragraph()
        p.text = "✔ " + item
        p.font.size = Pt(12.5)
        p.font.color.rgb = COLOR_TEXT_MAIN
        p.space_after = Pt(8)

    # =========================================================================
    # SLIDE 7: ALUR KERJA INTEGRASI AI
    # =========================================================================
    s7 = prs.slides.add_slide(blank_layout)
    set_slide_background(s7, COLOR_BG)
    add_header(s7, "Alur Kerja Integrasi AI (AI-Assisted Workflow)")

    steps = [
      ("1. Menetapkan Konvensi", "Menentukan aturan sistem desain lebih dulu: tema warna UMKM pastry, token terpusat, dan metodologi penamaan kelas BEM."),
      ("2. Contextual Prompting", "Memberikan konteks kebutuhan per-komponen (Button, Badge, Card, Modal) secara terarah dan terisolasi."),
      ("3. Human Verification", "Verifikasi kualitas oleh pengembang: pengecekan kontras warna, legibilitas tipografi, dan kelayakan user experience."),
      ("4. Testing & Code Quality", "Pengujian eksekusi Next.js build secara lokal (`npm run build`), memastikan 0 error dan performa rendering kilat."),
    ]

    for idx, (stitle, sdesc) in enumerate(steps):
        top_y = Inches(1.8 + idx * 1.25)
        add_card(s7, Inches(0.9), top_y, Inches(11.533), Inches(1.1))
        tb = s7.shapes.add_textbox(Inches(1.15), top_y + Inches(0.1), Inches(11.0), Inches(0.9))
        tf = tb.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = stitle
        p.font.size = Pt(15)
        p.font.bold = True
        p.font.color.rgb = COLOR_PRIMARY
        p.space_after = Pt(2)

        p2 = tf.add_paragraph()
        p2.text = sdesc
        p2.font.size = Pt(12)
        p2.font.color.rgb = COLOR_TEXT_MAIN

    # =========================================================================
    # SLIDE 8: KESIMPULAN & DEMO LIVE
    # =========================================================================
    s8 = prs.slides.add_slide(blank_layout)
    set_slide_background(s8, COLOR_BG)
    add_header(s8, "Kesimpulan & Demonstrasi Langsung")

    add_card(s8, Inches(0.9), Inches(1.8), Inches(11.533), Inches(4.8))
    tb = s8.shapes.add_textbox(Inches(1.3), Inches(2.1), Inches(10.7), Inches(4.2))
    tf = tb.text_frame
    tf.word_wrap = True

    p = tf.paragraphs[0]
    p.text = "🎉 Seluruh Ketentuan UTS Berhasil Dipenuhi 100%"
    p.font.size = Pt(20)
    p.font.bold = True
    p.font.color.rgb = COLOR_PRIMARY
    p.space_after = Pt(14)

    summary_items = [
      "Mini Design System AMORI Cake berhasil mengimplementasikan 6 komponen reusable yang modular dan berstandar BEM murni.",
      "Desain responsif telah diuji pada ukuran layar Desktop, Tablet, dan Mobile dengan breakpoint media query yang konsisten.",
      "Integrasi WhatsApp click-to-chat dan modal pop-up detail produk memberikan nilai guna nyata (*real-world usability*) bagi UMKM.",
      "Projek Next.js bersih, teroptimasi, dan siap didemonstrasikan di depan dosen penguji."
    ]
    for item in summary_items:
        p = tf.add_paragraph()
        p.text = "✅ " + item
        p.font.size = Pt(13)
        p.font.color.rgb = COLOR_TEXT_MAIN
        p.space_after = Pt(8)

    p_demo = tf.add_paragraph()
    p_demo.text = "\n🚀 Live Demo: http://localhost:3000   |   Terima Kasih & Sesi Tanya Jawab (Q&A)"
    p_demo.font.size = Pt(14)
    p_demo.font.bold = True
    p_demo.font.color.rgb = COLOR_PRIMARY_DARK

    # Save presentation
    output_path = r"d:\SEM 5\DESAIN SYSTEM\PRATIKUM\UTS\AMORI_CAKE_PRESENTASI_UTS.pptx"
    prs.save(output_path)
    print(f"Presentation saved successfully at: {output_path}")

if __name__ == '__main__':
    create_amori_presentation()

