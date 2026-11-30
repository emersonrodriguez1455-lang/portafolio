#!/usr/bin/env python3
"""CV de Emerson Gerardo Sontay Rodríguez. Diseño simple, una o dos páginas, apto para ATS."""

from pathlib import Path

from reportlab.lib.colors import Color, black
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

pdfmetrics.registerFont(
    TTFont("LiberationSans", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf")
)
pdfmetrics.registerFont(
    TTFont("LiberationSans-Bold", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf")
)

PAGE_W, PAGE_H = letter  # 612 x 792
LEFT, RIGHT = 54.0, 558.0
MAX_W = RIGHT - LEFT
BULLET_X = 66.0
BULLET_W = RIGHT - BULLET_X

NAME = 16.0
HL = 9.7
CONTACT = 8.5
HEAD = 9.1
BODY = 8.6
LEAD = 10.55
SECTION_GAP = 13.0
HEADER_RULE = 3.2
HEADER_TO_BODY = 12.2
JOB_GAP = 11.5

LINK_BLUE = Color(0x1A / 255, 0x4F / 255, 0xA0 / 255)
GRAY = Color(0x44 / 255, 0x44 / 255, 0x44 / 255)
RULE = Color(0x22 / 255, 0x22 / 255, 0x22 / 255)

REPO_ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = REPO_ROOT / "public" / "cv"


def rl_y(y_top: float) -> float:
    return PAGE_H - y_top


def width(text: str, bold: bool, size: float) -> float:
    return pdfmetrics.stringWidth(
        text, "LiberationSans-Bold" if bold else "LiberationSans", size
    )


def wrap_runs(runs, max_width: float, size: float):
    tokens = []
    for run in runs:
        text, bold = run[0], run[1]
        uri = run[2] if len(run) > 2 else None
        parts = text.split(" ")
        for i, p in enumerate(parts):
            piece = p if i == len(parts) - 1 else p + " "
            if piece:
                tokens.append((piece, bold, uri))
    lines, cur, cur_w = [], [], 0.0
    for tok, bold, uri in tokens:
        w = width(tok, bold, size)
        if cur and cur_w + w > max_width + 0.01:
            lines.append(cur)
            cur = [(tok, bold, uri)]
            cur_w = w
        else:
            cur.append((tok, bold, uri))
            cur_w += w
    if cur:
        lines.append(cur)
    merged = []
    for line in lines:
        m = []
        for tok, bold, uri in line:
            if m and m[-1][1] == bold and m[-1][2] == uri:
                m[-1] = (m[-1][0] + tok, bold, uri)
            else:
                m.append((tok, bold, uri))
        merged.append(m)
    return merged


class CV:
    def __init__(self, path, title, author="Emerson Gerardo Sontay Rodríguez"):
        self.path = path
        self.c = canvas.Canvas(str(path), pagesize=letter)
        self.c.setTitle(title)
        self.c.setAuthor(author)
        self.c.setSubject("Currículum — Desarrollador backend (Node.js, Express, SQL) y soporte TI")
        self.c.setProducer("Emerson Sontay CV")
        self.page = 1
        self.y = 0.0

    def font(self, bold, size, color=black):
        self.c.setFont("LiberationSans-Bold" if bold else "LiberationSans", size)
        self.c.setFillColor(color)

    def text(self, x, y, s, bold, size, color=black):
        self.font(bold, size, color)
        self.c.drawString(x, rl_y(y), s)
        return y

    def text_right(self, right, y, s, bold, size, color=black):
        self.font(bold, size, color)
        self.c.drawRightString(right, rl_y(y), s)

    def rule(self, x0, x1, y, lw=0.7, color=RULE):
        self.c.setStrokeColor(color)
        self.c.setLineWidth(lw)
        self.c.line(x0, rl_y(y), x1, rl_y(y))

    def link(self, uri, x0, y0_top, x1, y1_top):
        self.c.linkURL(uri, (x0, rl_y(y1_top), x1, rl_y(y0_top)), relative=0)

    def draw_runs(self, lines, x, y, size, leading, color=black, underline_links=True):
        for line in lines:
            xcur = x
            for text, bold, uri in line:
                col = LINK_BLUE if uri else color
                self.font(bold, size, col)
                self.c.drawString(xcur, rl_y(y), text)
                w = width(text, bold, size)
                if uri:
                    if underline_links:
                        self.rule(xcur, xcur + w, y + 1.1, lw=0.6, color=LINK_BLUE)
                    self.link(uri, xcur, y - size, xcur + w, y + 1.8)
                xcur += w
            y += leading
        return y - leading

    def maybe_page(self, needed=60):
        if self.y + needed < PAGE_H - 48:
            return
        self.c.showPage()
        self.page += 1
        self.y = 52.0

    def section(self, title, needed=52):
        self.maybe_page(needed)
        self.y += SECTION_GAP if self.y > 60 else 0
        self.text(LEFT, self.y, title, True, HEAD)
        self.rule(LEFT, RIGHT, self.y + HEADER_RULE, 0.75)
        self.y += HEADER_TO_BODY

    def save(self):
        self.c.showPage()
        self.c.save()


def contact_line(cv, y):
    # Chimaltenango, Guatemala · WhatsApp +502 5439 4463 · email
    parts = [
        ("Chimaltenango, Guatemala · WhatsApp ", False, None),
        ("+502 5439 4463", False, "https://wa.me/50254394463"),
        (" · ", False, None),
        ("emersonrodriguez1455@gmail.com", False, "mailto:emersonrodriguez1455@gmail.com"),
    ]
    x = LEFT
    for text, bold, uri in parts:
        col = LINK_BLUE if uri else GRAY
        cv.font(bold, CONTACT, col)
        cv.c.drawString(x, rl_y(y), text)
        w = width(text, bold, CONTACT)
        if uri:
            cv.rule(x, x + w, y + 1.05, lw=0.55, color=LINK_BLUE)
            cv.link(uri, x, y - CONTACT, x + w, y + 1.7)
        x += w
    return y


def links_line(cv, y):
    parts = [
        ("Portafolio: ", False, None),
        ("emersonsontay.me", False, "https://emersonsontay.me"),
        (" · GitHub: ", False, None),
        ("github.com/emersonrodriguez1455-lang", False, "https://github.com/emersonrodriguez1455-lang"),
    ]
    x = LEFT
    for text, bold, uri in parts:
        col = LINK_BLUE if uri else black
        cv.font(bold, CONTACT, col)
        cv.c.drawString(x, rl_y(y), text)
        w = width(text, bold, CONTACT)
        if uri:
            cv.rule(x, x + w, y + 1.05, lw=0.55, color=LINK_BLUE)
            cv.link(uri, x, y - CONTACT, x + w, y + 1.7)
        x += w
    return y


def job_header(cv, title, dates):
    cv.maybe_page(46)
    # If title + dates would overlap, put dates on the same baseline only when there's room
    date_w = width(dates, False, BODY)
    title_w = width(title, True, BODY)
    gap = 10
    if title_w + date_w + gap > MAX_W:
        cv.text(LEFT, cv.y, title, True, BODY)
        cv.y += LEAD
        cv.text_right(RIGHT, cv.y, dates, False, BODY, GRAY)
    else:
        cv.text(LEFT, cv.y, title, True, BODY)
        cv.text_right(RIGHT, cv.y, dates, False, BODY, GRAY)
    cv.y += LEAD


def bullets(cv, items, x=BULLET_X, w=BULLET_W):
    for i, runs in enumerate(items):
        if i:
            cv.y += LEAD + 1.2
        cv.maybe_page(28)
        cv.text(LEFT, cv.y, "•", False, 10.0)
        lines = wrap_runs(runs, w, BODY)
        cv.y = cv.draw_runs(lines, x, cv.y, BODY, LEAD)


def para(cv, runs, w=MAX_W):
    lines = wrap_runs(runs, w, BODY)
    cv.y = cv.draw_runs(lines, LEFT, cv.y, BODY, LEAD)


def build():
    out = OUT_DIR / "emerson-sontay-cv.pdf"
    cv = CV(out, "Emerson Gerardo Sontay Rodríguez — CV")

    y = 46.0
    cv.text(LEFT, y, "EMERSON GERARDO SONTAY RODRÍGUEZ", True, NAME)
    y = 63.2
    cv.text(
        LEFT,
        y,
        "Desarrollador backend (Node.js, Express, SQL) y soporte TI",
        True,
        HL,
    )
    y = 76.0
    contact_line(cv, y)
    y = 87.2
    links_line(cv, y)
    cv.y = y

    cv.section("PERFIL")
    para(
        cv,
        [
            (
                "Desarrollador con enfoque en backend (Node.js, Express, SQL y APIs REST) y experiencia "
                "en soporte de TI. En mi práctica profesional en Agroindustria Legumex (ago–sep 2026) "
                "trabajé con usuarios y desarrollé, con apoyo de herramientas de IA, las interfaces de "
                "Tickets TIC y Formatos TIC. Participé en los hackatones NextCraft 2026 (Rastro) y "
                "Build and Pitch 2026 (AgroAlerta AI). Inglés básico. Disponibilidad en cualquier horario.",
                False,
            )
        ],
    )

    cv.section("EXPERIENCIA")
    job_header(
        cv,
        "Desarrollador y soporte de TI · Práctica profesional · Agroindustria Legumex, El Tejar, Chimaltenango",
        "ago–sep 2026",
    )
    para(
        cv,
        [
            (
                "Práctica profesional supervisada de 5 semanas, 8 h diarias, en el área TIC. "
                "En pareja con una practicante de backend (Laravel).",
                False,
            )
        ],
    )
    cv.y += 7.0
    bullets(
        cv,
        [
            [
                ("Sistema de Formatos TIC", True),
                (
                    " (entregado el 11 sep, en uso en TIC): interfaz en React, Vite y Tailwind CSS, "
                    "desarrollada con apoyo de herramientas de IA, que unificó 6 formatos de papel "
                    "en 2 (entrega y devolución). Inventario, actas con firma digital y PDF; búsqueda, "
                    "filtros y CSV. Participé en el modelado de datos y, con el equipo, en corregir "
                    "un error de firmas en el PDF.",
                    False,
                ),
            ],
            [
                ("Sistema de Tickets TIC", True),
                (
                    " (presentado el 25 sep): interfaz con la identidad visual de la empresa, "
                    "desarrollada con apoyo de herramientas de IA, sobre el backend del ingeniero "
                    "del área. Prioridad, chat con imágenes, métricas, roles Usuario y Administrador "
                    "y recorrido guiado. Corregí un error que borraba lo que el usuario escribía "
                    "al actualizar. Pruebas en celular, tablet y escritorio.",
                    False,
                ),
            ],
            [
                ("Soporte a usuarios: ", True),
                (
                    "inventario de oficinas con un script en PowerShell; actas de entrega con "
                    "usuarios de 13 áreas; resolución de problemas y limpieza preventiva. "
                    "Presenté ambos sistemas al Jefe TIC, Pedro Soto.",
                    False,
                ),
            ],
        ],
    )

    cv.y += JOB_GAP
    job_header(
        cv,
        "Soporte técnico freelance · Ferretería y Herramientas JEED, Chimaltenango",
        "oct 2026",
    )
    bullets(
        cv,
        [
            [
                (
                    "Soporte técnico y mantenimiento preventivo en dos o tres computadoras, "
                    "durante alrededor de quince días.",
                    False,
                )
            ]
        ],
    )

    cv.y += JOB_GAP
    job_header(
        cv,
        "Atención al cliente y ventas · Negocio familiar de venta de alimentos",
        "ene 2021–nov 2025",
    )
    bullets(
        cv,
        [
            [
                (
                    "Atención al cliente y cobro en efectivo.",
                    False,
                )
            ]
        ],
    )

    cv.section("PROYECTOS")
    projects = [
        [
            ("Sistema de Tickets TIC. ", True),
            (
                "Canal interno de incidencias. Interfaz con apoyo de herramientas de IA. "
                "Presentado el 25 sep 2026. ",
                False,
            ),
            ("emersonsontay.me/proyectos/tickets-tic", False, "https://emersonsontay.me/proyectos/tickets-tic"),
        ],
        [
            ("Sistema de Formatos TIC. ", True),
            (
                "Inventario de equipos y actas en PDF. Interfaz con apoyo de herramientas de IA. "
                "Entregado el 11 sep 2026; en uso en TIC. ",
                False,
            ),
            ("emersonsontay.me/proyectos/formatos-tic", False, "https://emersonsontay.me/proyectos/formatos-tic"),
        ],
        [
            ("AgroAlerta AI · Hackatón Build and Pitch 2026 (UVG). ", True),
            (
                "MVP cafetalero (foto de hoja e inspecciones por finca). Concepción y pulido de la idea; "
                "prototipo con apoyo de herramientas de IA, sin aporte de código. ",
                False,
            ),
            ("emersonsontay.me/proyectos/agroalerta-ai", False, "https://emersonsontay.me/proyectos/agroalerta-ai"),
        ],
        [
            ("Rastro · Hackatón NextCraft 2026. ", True),
            (
                "Mapa para recorrer la ciudad a pie, con retos en lugares reales. Equipo de 4. "
                "Investigación, ideas y diseño; sin aporte de código. ",
                False,
            ),
            ("emersonsontay.me/proyectos/rastro", False, "https://emersonsontay.me/proyectos/rastro"),
        ],
    ]
    for i, runs in enumerate(projects):
        if i:
            cv.y += LEAD + 1.6
        cv.maybe_page(36)
        cv.text(LEFT, cv.y, "•", False, 10.0)
        lines = wrap_runs(runs, BULLET_W, BODY)
        cv.y = cv.draw_runs(lines, BULLET_X, cv.y, BODY, LEAD)

    cv.section("HABILIDADES")
    skills = [
        [("Backend:", True), (" Node.js, Express, API REST, JSON, Postman.", False)],
        [("Lenguajes:", True), (" JavaScript, SQL, HTML5, CSS.", False)],
        [
            ("Bases de datos (nivel básico):", True),
            (" PostgreSQL, MySQL y SQLite: tablas, llaves foráneas, INNER JOIN e índices.", False),
        ],
        [
            ("Frontend:", True),
            (" React, Vite, Tailwind CSS y consumo de API REST (experiencia en la práctica).", False),
        ],
        [
            ("Herramientas:", True),
            (" Git, GitHub, PowerShell (comandos básicos), Vercel y Render.", False),
        ],
        [
            ("Soporte TI:", True),
            (" inventario de equipos, mantenimiento preventivo, atención a usuarios.", False),
        ],
        [
            ("Trabajo con IA:", True),
            (
                " uso herramientas de IA como apoyo; dirijo el diseño, reviso el código y pruebo lo que entrego.",
                False,
            ),
        ],
    ]
    for i, runs in enumerate(skills):
        if i:
            cv.y += LEAD + 0.8
        cv.maybe_page(22)
        para(cv, runs)

    cv.section("CURSOS")
    cursos = [
        [
            ("Microsoft Certificado Profesional de Soporte de TI", True),
            (" (Coursera) — en curso.", False),
        ],
        [
            ("Cisco Networking Academy", True),
            (" — en curso.", False),
        ],
    ]
    for i, runs in enumerate(cursos):
        if i:
            cv.y += LEAD + 0.6
        cv.maybe_page(22)
        cv.text(LEFT, cv.y, "•", False, 10.0)
        lines = wrap_runs(runs, BULLET_W, BODY)
        cv.y = cv.draw_runs(lines, BULLET_X, cv.y, BODY, LEAD)

    cv.section("IDIOMAS")
    para(cv, [("Español (nativo) · Inglés (básico).", False)])

    cv.section("EDUCACIÓN", needed=72)
    job_header(
        cv,
        "Bachillerato Industrial con Especialidad en Computación",
        "2026",
    )
    para(cv, [("Liceo Cristiano Hispanoamericano, Chimaltenango.", False)])
    cv.y += JOB_GAP - 2
    job_header(
        cv,
        "Ingeniería en Sistemas · Universidad Mariano Gálvez",
        "inicio previsto 2027",
    )

    bottom = PAGE_H - cv.y
    print(f"pages={cv.page} last_y={cv.y:.1f} bottom_margin={bottom:.1f}")
    cv.save()
    print(f"wrote {out}")
    return out


if __name__ == "__main__":
    build()
