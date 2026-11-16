import os
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

def build_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6] # Blank slide

    # Brand Colors
    DARK_BG = RGBColor(10, 15, 29)      # #0A0F1D Deep Navy
    CARD_BG = RGBColor(18, 26, 47)      # #121A2F Card Navy
    CARD_BORDER = RGBColor(37, 52, 85)  # #253455 Subtle border
    PRIMARY = RGBColor(37, 99, 235)     # #2563EB Royal Blue
    ACCENT_CYAN = RGBColor(6, 182, 212) # #06B6D4 Electric Cyan
    EMERALD = RGBColor(16, 185, 129)    # #10B981 Emerald Green
    WHITE = RGBColor(255, 255, 255)
    SLATE_LIGHT = RGBColor(203, 213, 225) # Slate 300
    SLATE_MUTED = RGBColor(148, 163, 184) # Slate 400

    logo_path = os.path.abspath("frontend/public/logo.png")
    has_logo = os.path.exists(logo_path)

    def set_slide_background(slide, color):
        background = slide.background
        fill = background.fill
        fill.solid()
        fill.fore_color.rgb = color

    def add_card(slide, left, top, width, height, fill_color=CARD_BG, border_color=CARD_BORDER):
        shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
        shape.fill.solid()
        shape.fill.fore_color.rgb = fill_color
        if border_color:
            shape.line.color.rgb = border_color
            shape.line.width = Pt(1.5)
        else:
            shape.line.fill.background()
        return shape

    # =========================================================================
    # SLIDE 1: COVER & LOGO
    # =========================================================================
    slide1 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide1, DARK_BG)

    # Accent decorative top bar
    top_bar = slide1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.1))
    top_bar.fill.solid()
    top_bar.fill.fore_color.rgb = PRIMARY
    top_bar.line.fill.background()

    # Logo
    if has_logo:
        slide1.shapes.add_picture(logo_path, Inches(1.2), Inches(1.5), width=Inches(3.2))

    # Badge Pill
    badge_box = slide1.shapes.add_textbox(Inches(1.2), Inches(3.2), Inches(6.0), Inches(0.5))
    tf_b = badge_box.text_frame
    tf_b.word_wrap = True
    p_b = tf_b.paragraphs[0]
    p_b.text = "● UNIFIED HACKATHON & EXAMINATION PLATFORM"
    p_b.font.size = Pt(11)
    p_b.font.bold = True
    p_b.font.color.rgb = ACCENT_CYAN
    p_b.font.name = "Arial"

    # Main Title
    title_box = slide1.shapes.add_textbox(Inches(1.2), Inches(3.7), Inches(11.0), Inches(1.8))
    tf_t = title_box.text_frame
    tf_t.word_wrap = True
    p_t = tf_t.paragraphs[0]
    p_t.text = "Run Flawless Hackathons.\nConduct Coding Exams."
    p_t.font.size = Pt(40)
    p_t.font.bold = True
    p_t.font.color.rgb = WHITE
    p_t.font.name = "Arial"

    # Subtitle
    sub_box = slide1.shapes.add_textbox(Inches(1.2), Inches(5.6), Inches(10.5), Inches(1.0))
    tf_s = sub_box.text_frame
    tf_s.word_wrap = True
    p_s = tf_s.paragraphs[0]
    p_s.text = "Sub-second QR check-ins, synchronized problem releases, 40+ language proctored sandboxes, and post-hackathon deliverable incubation — with zero operational downtime."
    p_s.font.size = Pt(15)
    p_s.font.color.rgb = SLATE_LIGHT
    p_s.font.name = "Arial"

    # Website link footer
    web_box = slide1.shapes.add_textbox(Inches(1.2), Inches(6.7), Inches(5.0), Inches(0.4))
    tf_w = web_box.text_frame
    p_w = tf_w.paragraphs[0]
    p_w.text = "🌐 Live Platform: https://hackpro.in"
    p_w.font.size = Pt(13)
    p_w.font.bold = True
    p_w.font.color.rgb = PRIMARY
    p_w.font.name = "Arial"

    # =========================================================================
    # SLIDE 2: ABOUT PRODUCT
    # =========================================================================
    slide2 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide2, DARK_BG)

    # Slide Header
    h_box2 = slide2.shapes.add_textbox(Inches(1.0), Inches(0.7), Inches(11.3), Inches(1.2))
    tf_h2 = h_box2.text_frame
    p_h2_badge = tf_h2.paragraphs[0]
    p_h2_badge.text = "ABOUT THE PRODUCT"
    p_h2_badge.font.size = Pt(11)
    p_h2_badge.font.bold = True
    p_h2_badge.font.color.rgb = ACCENT_CYAN

    p_h2_title = tf_h2.add_paragraph()
    p_h2_title.text = "The Complete Operating System for Technical Events"
    p_h2_title.font.size = Pt(28)
    p_h2_title.font.bold = True
    p_h2_title.font.color.rgb = WHITE

    # 3 Pillar Cards
    pillars = [
        {
            "num": "01",
            "title": "The Industry Problem",
            "subtitle": "Fragmented & Fragile Event Stack",
            "desc": "Organizers juggle Google Forms, Discord bots, crash-prone shared spreadsheets, and unproctored coding editors. Registration lines stall and grading takes days.",
            "color": RGBColor(239, 68, 68)
        },
        {
            "num": "02",
            "title": "The HackPro Solution",
            "subtitle": "Single-Pane Command Engine",
            "desc": "A unified platform integrating participant registration, rapid QR physical validation, isolated code execution sandbox, and live mentor evaluation in one dashboard.",
            "color": PRIMARY
        },
        {
            "num": "03",
            "title": "Enterprise Reliability",
            "subtitle": "Engineered for Zero Downtime",
            "desc": "Built with high-throughput NoSQL database, low-latency API microservices, distributed caching, and offline-first scanner fallback for complete peace of mind.",
            "color": EMERALD
        }
    ]

    card_w = Inches(3.5)
    card_h = Inches(4.5)
    start_x = Inches(1.0)
    gap = Inches(0.4)

    for i, p in enumerate(pillars):
        x = start_x + i * (card_w + gap)
        add_card(slide2, x, Inches(2.1), card_w, card_h)

        tb = slide2.shapes.add_textbox(x + Inches(0.3), Inches(2.3), card_w - Inches(0.6), card_h - Inches(0.6))
        tf = tb.text_frame
        tf.word_wrap = True

        p_num = tf.paragraphs[0]
        p_num.text = p["num"]
        p_num.font.size = Pt(26)
        p_num.font.bold = True
        p_num.font.color.rgb = p["color"]

        p_t = tf.add_paragraph()
        p_t.text = p["title"]
        p_t.font.size = Pt(17)
        p_t.font.bold = True
        p_t.font.color.rgb = WHITE
        p_t.space_before = Pt(8)

        p_sub = tf.add_paragraph()
        p_sub.text = p["subtitle"]
        p_sub.font.size = Pt(11)
        p_sub.font.bold = True
        p_sub.font.color.rgb = ACCENT_CYAN
        p_sub.space_before = Pt(4)

        p_d = tf.add_paragraph()
        p_d.text = p["desc"]
        p_d.font.size = Pt(12)
        p_d.font.color.rgb = SLATE_LIGHT
        p_d.space_before = Pt(14)

    # =========================================================================
    # SLIDE 3: DELIVERABLES & CORE MODULES
    # =========================================================================
    slide3 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide3, DARK_BG)

    h_box3 = slide3.shapes.add_textbox(Inches(1.0), Inches(0.7), Inches(11.3), Inches(1.2))
    tf_h3 = h_box3.text_frame
    p_h3_b = tf_h3.paragraphs[0]
    p_h3_b.text = "CORE DELIVERABLES & ARCHITECTURE"
    p_h3_b.font.size = Pt(11)
    p_h3_b.font.bold = True
    p_h3_b.font.color.rgb = ACCENT_CYAN

    p_h3_t = tf_h3.add_paragraph()
    p_h3_t.text = "Four Pillars Powering Every Hackathon & Exam"
    p_h3_t.font.size = Pt(28)
    p_h3_t.font.bold = True
    p_h3_t.font.color.rgb = WHITE

    modules = [
        {
            "tag": "CHECK-IN SPEED",
            "name": "Sub-Second QR Pass Desk",
            "stat": "1.2s",
            "stat_label": "Avg Scan Verification",
            "desc": "Encrypted digital passes issued to WhatsApp & Email. Scan 1,000+ candidates in under 15 minutes with zero bottleneck queues."
        },
        {
            "tag": "EVALUATION ENGINE",
            "name": "Proctored Multi-Language Sandbox",
            "stat": "40+",
            "stat_label": "Languages (Python, Java, C++)",
            "desc": "Isolated compiler cluster testing code against hidden unit test cases with runtime enforcement, memory limits, and anti-cheat tracking."
        },
        {
            "tag": "JURY & SCORING",
            "name": "Live Synchronized Review Portal",
            "stat": "100%",
            "stat_label": "Transparent Rubrics",
            "desc": "Synchronized milestone release (Ideation -> Architecture -> Demo). Real-time score cards and weighted mentor grading dashboards."
        },
        {
            "tag": "VALUE CREATION",
            "name": "Deliverables Incubation Pipeline",
            "stat": "Zero",
            "stat_label": "Lost Prototypes",
            "desc": "Automated GitHub repo archiving, pitch deck aggregation, judge feedback export, and fast-track incubation conversion after the event."
        }
    ]

    mod_w = Inches(2.65)
    mod_h = Inches(4.7)
    start_x3 = Inches(1.0)
    gap3 = Inches(0.24)

    for i, m in enumerate(modules):
        x = start_x3 + i * (mod_w + gap3)
        add_card(slide3, x, Inches(2.1), mod_w, mod_h)

        tb = slide3.shapes.add_textbox(x + Inches(0.25), Inches(2.25), mod_w - Inches(0.5), mod_h - Inches(0.5))
        tf = tb.text_frame
        tf.word_wrap = True

        p_tag = tf.paragraphs[0]
        p_tag.text = m["tag"]
        p_tag.font.size = Pt(10)
        p_tag.font.bold = True
        p_tag.font.color.rgb = ACCENT_CYAN

        p_name = tf.add_paragraph()
        p_name.text = m["name"]
        p_name.font.size = Pt(16)
        p_name.font.bold = True
        p_name.font.color.rgb = WHITE
        p_name.space_before = Pt(6)

        # Highlight Stat
        p_stat = tf.add_paragraph()
        p_stat.text = m["stat"]
        p_stat.font.size = Pt(28)
        p_stat.font.bold = True
        p_stat.font.color.rgb = PRIMARY
        p_stat.space_before = Pt(12)

        p_stat_lbl = tf.add_paragraph()
        p_stat_lbl.text = m["stat_label"]
        p_stat_lbl.font.size = Pt(10)
        p_stat_lbl.font.color.rgb = SLATE_MUTED

        p_desc = tf.add_paragraph()
        p_desc.text = m["desc"]
        p_desc.font.size = Pt(11)
        p_desc.font.color.rgb = SLATE_LIGHT
        p_desc.space_before = Pt(12)

    # =========================================================================
    # SLIDE 4: PRICING PLANS (AT THE MIDDLE AS REQUESTED!)
    # =========================================================================
    slide4 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide4, DARK_BG)

    h_box4 = slide4.shapes.add_textbox(Inches(1.0), Inches(0.7), Inches(11.3), Inches(1.2))
    tf_h4 = h_box4.text_frame
    p_h4_b = tf_h4.paragraphs[0]
    p_h4_b.text = "TRANSPARENT VALUE TIERS"
    p_h4_b.font.size = Pt(11)
    p_h4_b.font.bold = True
    p_h4_b.font.color.rgb = ACCENT_CYAN

    p_h4_t = tf_h4.add_paragraph()
    p_h4_t.text = "Flexible Pricing for Every Scale of Competition"
    p_h4_t.font.size = Pt(28)
    p_h4_t.font.bold = True
    p_h4_t.font.color.rgb = WHITE

    tiers = [
        {
            "name": "Community & Campus",
            "price": "Free / Tier 1",
            "target": "Small College Clubs & Meetups",
            "highlight": False,
            "badge": "STARTER",
            "features": [
                "✓ Up to 150 Hackathon Registrants",
                "✓ Standard Dynamic QR Attendance",
                "✓ Real-time Leaderboard Display",
                "✓ Brevo OTP Email Authentication",
                "✓ Community Support & Docs"
            ]
        },
        {
            "name": "Institutional Pro",
            "price": "Standard Lic.",
            "target": "University & Inter-College Summits",
            "highlight": True,
            "badge": "MOST POPULAR",
            "features": [
                "✓ Up to 1,500 Participants",
                "✓ 40+ Language Sandbox Compiler",
                "✓ Mentor Milestone Review Portal",
                "✓ WhatsApp + Email Ticket Delivery",
                "✓ Automated Certificate Generator",
                "✓ Dedicated SLA & Onboarding"
            ]
        },
        {
            "name": "Enterprise Summit",
            "price": "Custom Scale",
            "target": "Corporate & National Level Hackathons",
            "highlight": False,
            "badge": "ENTERPRISE",
            "features": [
                "✓ 10,000+ Concurrent Coders",
                "✓ Multi-Cloud High Availability Cluster",
                "✓ Custom Domain & White-label Branding",
                "✓ Post-Event Incubation & IP Pipeline",
                "✓ Dedicated On-Site Technical Engineer",
                "✓ Custom Anti-Cheat & Plagiarism Scan"
            ]
        }
    ]

    t_w = Inches(3.55)
    t_h = Inches(4.7)
    start_x4 = Inches(1.0)
    gap4 = Inches(0.33)

    for i, t in enumerate(tiers):
        x = start_x4 + i * (t_w + gap4)
        border = PRIMARY if t["highlight"] else CARD_BORDER
        fill = RGBColor(22, 33, 62) if t["highlight"] else CARD_BG
        add_card(slide4, x, Inches(2.1), t_w, t_h, fill_color=fill, border_color=border)

        tb = slide4.shapes.add_textbox(x + Inches(0.3), Inches(2.25), t_w - Inches(0.6), t_h - Inches(0.5))
        tf = tb.text_frame
        tf.word_wrap = True

        p_b = tf.paragraphs[0]
        p_b.text = t["badge"]
        p_b.font.size = Pt(10)
        p_b.font.bold = True
        p_b.font.color.rgb = ACCENT_CYAN if not t["highlight"] else EMERALD

        p_n = tf.add_paragraph()
        p_n.text = t["name"]
        p_n.font.size = Pt(18)
        p_n.font.bold = True
        p_n.font.color.rgb = WHITE
        p_n.space_before = Pt(4)

        p_pr = tf.add_paragraph()
        p_pr.text = t["price"]
        p_pr.font.size = Pt(24)
        p_pr.font.bold = True
        p_pr.font.color.rgb = ACCENT_CYAN if t["highlight"] else WHITE
        p_pr.space_before = Pt(8)

        p_tg = tf.add_paragraph()
        p_tg.text = t["target"]
        p_tg.font.size = Pt(10)
        p_tg.font.color.rgb = SLATE_MUTED

        for feat in t["features"]:
            pf = tf.add_paragraph()
            pf.text = feat
            pf.font.size = Pt(11)
            pf.font.color.rgb = SLATE_LIGHT
            pf.space_before = Pt(6)

    # =========================================================================
    # SLIDE 5: CONTACT DETAILS
    # =========================================================================
    slide5 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide5, DARK_BG)

    h_box5 = slide5.shapes.add_textbox(Inches(1.0), Inches(0.7), Inches(11.3), Inches(1.2))
    tf_h5 = h_box5.text_frame
    p_h5_b = tf_h5.paragraphs[0]
    p_h5_b.text = "CONNECT WITH OUR ENGINEERING DESK"
    p_h5_b.font.size = Pt(11)
    p_h5_b.font.bold = True
    p_h5_b.font.color.rgb = ACCENT_CYAN

    p_h5_t = tf_h5.add_paragraph()
    p_h5_t.text = "Let’s Plan Your Next Technical Flagship Event"
    p_h5_t.font.size = Pt(28)
    p_h5_t.font.bold = True
    p_h5_t.font.color.rgb = WHITE

    contacts = [
        {
            "icon": "✉️",
            "label": "OFFICIAL EMAIL",
            "val": "sarvanan@hackpro.in",
            "sub": "Direct inquiries for institutional partnerships & demos"
        },
        {
            "icon": "📞",
            "label": "DIRECT HOTLINE & WHATSAPP",
            "val": "+91 81899 85823",
            "sub": "24/7 organizer dispatch & emergency architecture support"
        },
        {
            "icon": "🌐",
            "label": "OFFICIAL PRODUCTION PORTAL",
            "val": "https://hackpro.in",
            "sub": "Explore blueprints, scope calculators & platform specs"
        },
        {
            "icon": "🚀",
            "label": "LIVE OPS CLOUD APP",
            "val": "https://app.hackpro.in",
            "sub": "Host dashboard, QR scanner terminal & exam sandbox"
        }
    ]

    c_w = Inches(5.3)
    c_h = Inches(2.1)
    coords = [
        (Inches(1.0), Inches(2.2)),
        (Inches(7.0), Inches(2.2)),
        (Inches(1.0), Inches(4.7)),
        (Inches(7.0), Inches(4.7))
    ]

    for i, c in enumerate(contacts):
        x, y = coords[i]
        add_card(slide5, x, y, c_w, c_h)

        tb = slide5.shapes.add_textbox(x + Inches(0.35), y + Inches(0.25), c_w - Inches(0.7), c_h - Inches(0.5))
        tf = tb.text_frame
        tf.word_wrap = True

        p_lbl = tf.paragraphs[0]
        p_lbl.text = f"{c['icon']}  {c['label']}"
        p_lbl.font.size = Pt(10)
        p_lbl.font.bold = True
        p_lbl.font.color.rgb = ACCENT_CYAN

        p_val = tf.add_paragraph()
        p_val.text = c["val"]
        p_val.font.size = Pt(18)
        p_val.font.bold = True
        p_val.font.color.rgb = WHITE
        p_val.space_before = Pt(6)

        p_sub = tf.add_paragraph()
        p_sub.text = c["sub"]
        p_sub.font.size = Pt(11)
        p_sub.font.color.rgb = SLATE_LIGHT
        p_sub.space_before = Pt(4)

    # =========================================================================
    # SLIDE 6: THANK YOU
    # =========================================================================
    slide6 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide6, DARK_BG)

    # Center card
    center_w = Inches(9.5)
    center_h = Inches(5.2)
    center_x = (Inches(13.333) - center_w) / 2
    center_y = (Inches(7.5) - center_h) / 2
    add_card(slide6, center_x, center_y, center_w, center_h, fill_color=CARD_BG, border_color=PRIMARY)

    tb6 = slide6.shapes.add_textbox(center_x + Inches(0.5), center_y + Inches(0.5), center_w - Inches(1.0), center_h - Inches(1.0))
    tf6 = tb6.text_frame
    tf6.word_wrap = True

    p6_b = tf6.paragraphs[0]
    p6_b.alignment = PP_ALIGN.CENTER
    p6_b.text = "HACKPRO TECHNOLOGIES"
    p6_b.font.size = Pt(12)
    p6_b.font.bold = True
    p6_b.font.color.rgb = ACCENT_CYAN

    p6_t = tf6.add_paragraph()
    p6_t.alignment = PP_ALIGN.CENTER
    p6_t.text = "Thank You!"
    p6_t.font.size = Pt(44)
    p6_t.font.bold = True
    p6_t.font.color.rgb = WHITE
    p6_t.space_before = Pt(10)

    p6_m = tf6.add_paragraph()
    p6_m.alignment = PP_ALIGN.CENTER
    p6_m.text = "Empowering Universities, Hackathons & Tech Communities Worldwide."
    p6_m.font.size = Pt(16)
    p6_m.font.bold = True
    p6_m.font.color.rgb = SLATE_LIGHT
    p6_m.space_before = Pt(10)

    p6_sub = tf6.add_paragraph()
    p6_sub.alignment = PP_ALIGN.CENTER
    p6_sub.text = "Ready to transform your technical evaluation operations? Let's build together."
    p6_sub.font.size = Pt(13)
    p6_sub.font.color.rgb = SLATE_MUTED
    p6_sub.space_before = Pt(8)

    p6_links = tf6.add_paragraph()
    p6_links.alignment = PP_ALIGN.CENTER
    p6_links.text = "🌐 hackpro.in   |   ✉️ sarvanan@hackpro.in   |   📱 +91 81899 85823"
    p6_links.font.size = Pt(14)
    p6_links.font.bold = True
    p6_links.font.color.rgb = ACCENT_CYAN
    p6_links.space_before = Pt(25)

    out_file = "HackPro_Presentation.pptx"
    prs.save(out_file)
    print(f"Presentation successfully saved to {os.path.abspath(out_file)}")

if __name__ == "__main__":
    build_presentation()
