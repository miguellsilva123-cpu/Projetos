"""Gera as 3 planilhas do produto. Uso: python3 _gerador/planilhas.py
Abrem no Excel e no Google Sheets (Arquivo > Importar > Fazer upload)."""
import json
import os
from datetime import date, timedelta

from openpyxl import Workbook
from openpyxl.chart import LineChart, Reference
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.datavalidation import DataValidation

G = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.dirname(G)
EX = json.load(open(os.path.join(G, "src", "exercicios.json"), encoding="utf8"))

PRETO, GRAFITE, LARANJA, CLARO, CINZA = "111214", "2A2D31", "FF5A1F", "FFF0EA", "F4F5F7"
VERDE, AMARELO, VERMELHO = "D8F3E3", "FFF3C4", "FAD4D1"
F_TIT = Font(name="Inter", size=16, bold=True, color=PRETO)
F_CAB = Font(name="Inter", size=10, bold=True, color="FFFFFF")
F_TXT = Font(name="Inter", size=10, color="23262A")
F_NEG = Font(name="Inter", size=10, bold=True, color=PRETO)
F_NOTA = Font(name="Inter", size=9, italic=True, color="6B7077")
P_CAB = PatternFill("solid", fgColor=GRAFITE)
P_ENTRADA = PatternFill("solid", fgColor="FFFBEA")
P_CLARO = PatternFill("solid", fgColor=CLARO)
P_CINZA = PatternFill("solid", fgColor=CINZA)
LINHA = Border(bottom=Side(style="thin", color="DFE2E6"))
QUEBRA = Alignment(wrap_text=True, vertical="top")


def cabecalho(ws, linha, titulos, larguras=None):
    for i, t in enumerate(titulos, 1):
        c = ws.cell(row=linha, column=i, value=t)
        c.font, c.fill = F_CAB, P_CAB
        c.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[linha].height = 32
    if larguras:
        for i, w in enumerate(larguras, 1):
            ws.column_dimensions[get_column_letter(i)].width = w


def titulo(ws, texto, sub=None):
    ws["A1"] = texto
    ws["A1"].font = F_TIT
    ws.row_dimensions[1].height = 26
    if sub:
        ws["A2"] = sub
        ws["A2"].font = F_NOTA


def estilo_linhas(ws, l1, l2, ncol):
    for r in range(l1, l2 + 1):
        for c in range(1, ncol + 1):
            cel = ws.cell(row=r, column=c)
            if not (cel.font and cel.font.bold):
                cel.font = F_TXT
            cel.border = LINHA


def entrada(cel):
    cel.fill = P_ENTRADA


# ---------------------------------------------------------------- PLANILHA DE TREINO
def planilha_treino():
    wb = Workbook()

    # Comece aqui
    ws = wb.active
    ws.title = "Comece aqui"
    titulo(ws, "Caneta Sem Perder Músculo · Planilha de treino de 12 semanas")
    linhas = [
        ("Como usar", True),
        ("1. Na tabela abaixo, escolha o nível inicial de cada exercício (1, 2, 3 ou Alt). Veja o Módulo 2 do ebook para saber onde começar.", False),
        ("2. Vá para a aba Plano. Cada linha é um exercício de uma sessão. A sequência A/B já está pronta.", False),
        ("3. Em cada treino, preencha: data, carga (kg), repetições feitas e se completou tudo com controle (S ou N).", False),
        ("4. Quando você marcar S em dois treinos seguidos do mesmo exercício, com o mesmo nível e a mesma carga, aparece SUBA na coluna Aviso.", False),
        ("5. Subiu de nível? Troque o número na coluna Nível daquela linha: as sessões seguintes acompanham sozinhas.", False),
        ("6. Células amarelas são para você preencher. As outras se calculam sozinhas.", False),
        ("", False),
        ("Material educativo. Não substitui acompanhamento médico, nutricional ou de educação física. Treine sobrando 2 a 3 repetições, sem ir até a falha.", False),
    ]
    for i, (t, neg) in enumerate(linhas, 3):
        c = ws.cell(row=i, column=1, value=t)
        c.font = F_NEG if neg else F_TXT
        c.alignment = Alignment(wrap_text=True)
    ws.column_dimensions["A"].width = 30
    ws.column_dimensions["B"].width = 14
    ws.column_dimensions["C"].width = 40
    for r in range(4, 12):
        ws.merge_cells(start_row=r, start_column=1, end_row=r, end_column=6)
        ws.row_dimensions[r].height = 30

    l0 = 14
    cabecalho(ws, l0, ["Exercício", "Nível inicial", "Versão escolhida"])
    dv = DataValidation(type="list", formula1='"1,2,3,Alt"', allow_blank=False)
    ws.add_data_validation(dv)
    for i, e in enumerate(EX):
        r = l0 + 1 + i
        ws.cell(row=r, column=1, value=e["nome"]).font = F_NEG
        c = ws.cell(row=r, column=2, value=1)
        entrada(c)
        dv.add(c)
        ws.cell(row=r, column=3, value=f'=IFERROR(INDEX(Biblioteca!$C$2:$F$9,MATCH(A{r},Biblioteca!$A$2:$A$9,0),IF(B{r}="Alt",4,B{r})),"")')
    estilo_linhas(ws, l0 + 1, l0 + len(EX), 3)
    for i in range(len(EX)):
        entrada(ws.cell(row=l0 + 1 + i, column=2))

    # Biblioteca
    wb_b = wb.create_sheet("Biblioteca")
    cabecalho(wb_b, 1, ["Exercício", "Treino", "Nível 1 (casa, sem peso)", "Nível 2 (halter ou elástico)", "Nível 3 (academia)", "Alternativa (academia)", "Erro comum", "Como adaptar"],
              [20, 8, 30, 32, 32, 28, 44, 44])
    for i, e in enumerate(EX, 2):
        vals = [e["nome"], e["treino"], e["n1"]["nome"], e["n2"]["nome"], e["n3"]["nome"], e["alt"]["nome"], e["erro"], e["ajuste"]]
        for j, v in enumerate(vals, 1):
            c = wb_b.cell(row=i, column=j, value=v)
            c.alignment = QUEBRA
        wb_b.row_dimensions[i].height = 48
    estilo_linhas(wb_b, 2, 9, 8)
    wb_b.freeze_panes = "B2"

    # Plano
    wp = wb.create_sheet("Plano", 1)
    titulo(wp, "Plano de 12 semanas", "Amarelo = você preenche. Termine cada série sobrando o que a coluna Sobra pede.")
    cols = ["Sessão", "Semana", "Fase", "Treino", "Exercício", "Nível", "Versão do exercício", "Séries", "Repetições", "Sobra", "Descanso",
            "Data", "Carga (kg)", "Reps feitas", "Completou com controle? (S/N)", "Aviso"]
    cabecalho(wp, 4, cols, [7, 7.5, 13, 7, 19, 6.5, 34, 7, 16, 7, 10, 11, 9, 10, 13, 22])
    sessoes = []
    for sem in range(1, 13):
        n = 2 if sem <= 2 else 3
        for _ in range(n):
            sessoes.append(sem)
    exA = [e for e in EX if e["treino"] == "A"]
    exB = [e for e in EX if e["treino"] == "B"]
    dv_n = DataValidation(type="list", formula1='"1,2,3,Alt"', allow_blank=False)
    dv_s = DataValidation(type="list", formula1='"S,N"', allow_blank=True)
    wp.add_data_validation(dv_n)
    wp.add_data_validation(dv_s)

    def fase(sem):
        if sem <= 4:
            return "Adaptação"
        if sem <= 8:
            return "Força"
        return "Reteste" if sem == 12 else "Consolidação"

    def prescricao(sem, pos, e):
        if sem <= 2:
            s, r, sob, d = "2", "10–12", "3–4", "60–90 s"
        elif sem <= 4:
            s, r, sob, d = "2–3", "10–12", "3", "60–90 s"
        elif sem <= 8:
            s, r, sob, d = "3", "8–10", "2–3", "90–120 s"
        else:
            s = "2–3" if sem == 12 else "3"
            r, sob, d = ("6–8", "2", "2 min") if pos < 2 else ("10–12", "2", "90 s")
        if e["id"] == "core":
            r = "8–12/lado · 20–40 s · 20–30 m"
        if e["id"] == "unilateral":
            r += " por perna"
        return s, r, sob, d

    r = 5
    nivel_ini = {e["id"]: 15 + i for i, e in enumerate(EX)}  # linha na aba Comece aqui
    for k, sem in enumerate(sessoes):
        treino = "A" if k % 2 == 0 else "B"
        lista = exA if treino == "A" else exB
        for pos, e in enumerate(lista):
            s, reps, sob, d = prescricao(sem, pos, e)
            vals = [k + 1, sem, fase(sem), treino, e["nome"]]
            for j, v in enumerate(vals, 1):
                wp.cell(row=r, column=j, value=v)
            # Nível: as 2 primeiras sessões puxam do "Comece aqui"; depois, repete o da mesma posição 2 sessões antes (8 linhas acima)
            cn = wp.cell(row=r, column=6, value=f"='Comece aqui'!B{nivel_ini[e['id']]}" if k < 2 else f"=F{r-8}")
            entrada(cn)
            dv_n.add(cn)
            wp.cell(row=r, column=7, value=f'=IFERROR(INDEX(Biblioteca!$C$2:$F$9,MATCH(E{r},Biblioteca!$A$2:$A$9,0),IF(F{r}="Alt",4,F{r})),"")')
            for j, v in zip(range(8, 12), [s, reps, sob, d]):
                wp.cell(row=r, column=j, value=v)
            for j in (12, 13, 14, 15):
                entrada(wp.cell(row=r, column=j))
            wp.cell(row=r, column=12).number_format = "DD/MM"
            dv_s.add(wp.cell(row=r, column=15))
            if k >= 2:
                wp.cell(row=r, column=16, value=f'=IF(AND(O{r}="S",O{r-8}="S",F{r}=F{r-8},M{r}=M{r-8}),"SUBA nível ou carga","")')
            if treino == "A":
                for j in range(1, 6):
                    wp.cell(row=r, column=j).fill = P_CINZA
            r += 1
    ultima = r - 1
    estilo_linhas(wp, 5, ultima, len(cols))
    for rr in range(5, ultima + 1):
        for j in (12, 13, 14, 15):
            entrada(wp.cell(row=rr, column=j))
        entrada(wp.cell(row=rr, column=6))
        wp.cell(row=rr, column=5).font = F_NEG
    wp.conditional_formatting.add(f"P5:P{ultima}", FormulaRule(formula=[f'P5<>""'], fill=PatternFill("solid", fgColor=LARANJA), font=Font(bold=True, color="FFFFFF")))
    wp.conditional_formatting.add(f"O5:O{ultima}", CellIsRule(operator="equal", formula=['"S"'], fill=PatternFill("solid", fgColor=VERDE)))
    wp.freeze_panes = "F5"
    wp.auto_filter.ref = f"A4:P{ultima}"

    # Testes
    wt = wb.create_sheet("Testes", 2)
    titulo(wt, "Testes de força e medidas", "Dia zero, semana 6 e semana 12. Veja o Módulo 5 do ebook.")
    cabecalho(wt, 4, ["Medida", "Dia zero", "Semana 6", "Semana 12", "Diferença (12 − zero)", "Como medir"], [30, 12, 12, 12, 20, 60])
    medidas = [
        ("Data", "dd/mm"),
        ("Peso (kg)", "Ao acordar, depois do banheiro. Média de 2 a 3 pesagens na semana."),
        ("Cintura (cm)", "Fita na altura do umbigo, barriga relaxada."),
        ("Teste da cadeira (vezes em 30 s)", "Braços cruzados, sentar e levantar completamente."),
        ("Flexões (nº)", "No seu nível, até sobrar 1 no tanque."),
        ("Nível da flexão", "Inclinada, joelhos ou chão."),
        ("Agachamento: carga para 10 reps (kg)", "Sobrando 2."),
        ("Remada: carga para 10 reps (kg)", "Sobrando 2."),
        ("Fotos tiradas? (S/N)", "Frente, lado, costas e braço."),
    ]
    for i, (m, como) in enumerate(medidas, 5):
        wt.cell(row=i, column=1, value=m).font = F_NEG
        for j in (2, 3, 4):
            entrada(wt.cell(row=i, column=j))
        if i in (6, 7, 8, 9, 11, 12):
            wt.cell(row=i, column=5, value=f'=IF(AND(ISNUMBER(B{i}),ISNUMBER(D{i})),D{i}-B{i},"")')
        wt.cell(row=i, column=6, value=como)
    estilo_linhas(wt, 5, 13, 6)
    for i in range(5, 14):
        for j in (2, 3, 4):
            entrada(wt.cell(row=i, column=j))
    for j in (2, 3, 4):
        wt.cell(row=5, column=j).number_format = "DD/MM/YYYY"
    wt["A15"] = "Como ler: peso caindo com força igual ou subindo = perdendo gordura e segurando músculo. Força caindo 2 semanas seguidas = revise proteína, água e sono e fale com quem te acompanha."
    wt["A15"].font = F_NOTA
    wt.merge_cells("A15:F16")
    wt["A15"].alignment = Alignment(wrap_text=True)

    out = os.path.join(RAIZ, "01-produto", "Planilha-Treino-12-Semanas.xlsx")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    wb.save(out)
    print("XLSX ", os.path.relpath(out, RAIZ), f"({len(sessoes)} sessões, {ultima-4} linhas)")


# ---------------------------------------------------------------- PAINEL (BÔNUS)
def painel():
    wb = Workbook()
    wc = wb.active
    wc.title = "Configuração"
    titulo(wc, "Painel de acompanhamento · 3 metas por dia", "Preencha as células amarelas. Funciona no Google Sheets: Arquivo > Importar > Fazer upload.")
    cfg = [
        ("Data de início do plano", date(2026, 12, 15), "DD/MM/YYYY", "O dia do seu primeiro treino."),
        ("Peso atual (kg)", 100, "0.0", ""),
        ("Peso que você quer ter (kg)", 85, "0.0", "Usado na conta de proteína."),
        ("Proteína: gramas por kg", 1.2, "0.0", "Referência geral de 1,2 a 1,6. Confirme o seu número com o nutricionista."),
        ("Água: ml por kg", 35, "0", "Referência geral de 30 a 35. Siga o seu médico se tiver restrição de líquidos."),
    ]
    cabecalho(wc, 4, ["Item", "Valor", "Observação"], [34, 14, 70])
    for i, (k, v, fmt, obs) in enumerate(cfg, 5):
        wc.cell(row=i, column=1, value=k).font = F_NEG
        c = wc.cell(row=i, column=2, value=v)
        c.number_format = fmt
        entrada(c)
        wc.cell(row=i, column=3, value=obs).font = F_NOTA
    wc["A11"], wc["B11"] = "Sua meta de proteína (g/dia)", "=ROUND(B7*B8,0)"
    wc["A12"], wc["B12"] = "Sua meta de água (litros/dia)", "=ROUND(B6*B9/1000,1)"
    for a in ("A11", "A12"):
        wc[a].font = F_NEG
    for b in ("B11", "B12"):
        wc[b].fill = P_CLARO
        wc[b].font = Font(name="Inter", size=12, bold=True, color=LARANJA)
    wc["A14"] = "Material educativo. Não substitui acompanhamento médico, nutricional ou de educação física."
    wc["A14"].font = F_NOTA

    # Diário
    wd = wb.create_sheet("Diário")
    titulo(wd, "Diário · 84 dias", "Semáforo: V, A ou R. Treino: S quando fez (vale treino de 20 min, 3 séries, caminhada ou descanso planejado).")
    cols = ["Dia", "Data", "Semana", "Semáforo (V/A/R)", "Treino feito? (S/N)", "Proteína (g)", "Água (L)", "Proteína ok", "Água ok", "Pontos (0–3)", "Observação"]
    cabecalho(wd, 4, cols, [6, 11, 8, 11, 11, 11, 9, 10, 9, 10, 40])
    dv_sem = DataValidation(type="list", formula1='"V,A,R"', allow_blank=True)
    dv_sn = DataValidation(type="list", formula1='"S,N"', allow_blank=True)
    wd.add_data_validation(dv_sem)
    wd.add_data_validation(dv_sn)
    for d in range(84):
        r = 5 + d
        wd.cell(row=r, column=1, value=d + 1)
        c = wd.cell(row=r, column=2, value=f"=Configuração!$B$5+A{r}-1")
        c.number_format = "DDD DD/MM"
        wd.cell(row=r, column=3, value=f"=INT((A{r}-1)/7)+1")
        for j in (4, 5, 6, 7):
            entrada(wd.cell(row=r, column=j))
        dv_sem.add(wd.cell(row=r, column=4))
        dv_sn.add(wd.cell(row=r, column=5))
        wd.cell(row=r, column=8, value=f'=IF(F{r}="","",IF(F{r}>=Configuração!$B$11*0.9,"✓",""))')
        wd.cell(row=r, column=9, value=f'=IF(G{r}="","",IF(G{r}>=Configuração!$B$12*0.9,"✓",""))')
        wd.cell(row=r, column=10, value=f'=(E{r}="S")+(H{r}="✓")+(I{r}="✓")')
        entrada(wd.cell(row=r, column=11))
    estilo_linhas(wd, 5, 88, 11)
    for r in range(5, 89):
        for j in (4, 5, 6, 7, 11):
            entrada(wd.cell(row=r, column=j))
    wd.conditional_formatting.add("D5:D88", CellIsRule(operator="equal", formula=['"V"'], fill=PatternFill("solid", fgColor="7BD3A0")))
    wd.conditional_formatting.add("D5:D88", CellIsRule(operator="equal", formula=['"A"'], fill=PatternFill("solid", fgColor="FFD95E")))
    wd.conditional_formatting.add("D5:D88", CellIsRule(operator="equal", formula=['"R"'], fill=PatternFill("solid", fgColor="F28B82")))
    wd.conditional_formatting.add("J5:J88", CellIsRule(operator="equal", formula=["3"], fill=PatternFill("solid", fgColor=VERDE), font=Font(bold=True)))
    wd.freeze_panes = "D5"
    wd["M4"] = "Proteína ok e Água ok aparecem quando você chega a 90% da meta."
    wd["M4"].font = F_NOTA

    # Medidas
    wm = wb.create_sheet("Medidas")
    titulo(wm, "Medidas semanais", "Uma linha por semana. O gráfico mostra peso e força juntos: o objetivo é o peso descer sem a força cair.")
    cabecalho(wm, 4, ["Semana", "Peso médio (kg)", "Cintura (cm)", "Agachamento: carga (kg)", "Remada: carga (kg)", "Teste da cadeira (30 s)"], [9, 14, 12, 16, 16, 16])
    for s in range(13):
        r = 5 + s
        wm.cell(row=r, column=1, value=s)
        for j in range(2, 7):
            entrada(wm.cell(row=r, column=j))
    wm["A18"] = "Semana 0 = dia zero, antes do primeiro treino."
    wm["A18"].font = F_NOTA
    estilo_linhas(wm, 5, 17, 6)
    for r in range(5, 18):
        for j in range(2, 7):
            entrada(wm.cell(row=r, column=j))
    ch = LineChart()
    ch.title = "Peso e força"
    ch.y_axis.title = "kg"
    ch.x_axis.title = "Semana"
    ch.height, ch.width = 8, 18
    ch.add_data(Reference(wm, min_col=2, min_row=4, max_row=17), titles_from_data=True)
    ch.add_data(Reference(wm, min_col=4, min_row=4, max_row=17), titles_from_data=True)
    ch.add_data(Reference(wm, min_col=5, min_row=4, max_row=17), titles_from_data=True)
    ch.set_categories(Reference(wm, min_col=1, min_row=5, max_row=17))
    wm.add_chart(ch, "H4")

    # Semanas (resumo) — fica como primeira aba depois da Configuração
    wsm = wb.create_sheet("Resumo", 1)
    titulo(wsm, "Resumo das 12 semanas", "Meta: 15 de 21 pontos por semana (3 metas × 7 dias).")
    cabecalho(wsm, 4, ["Semana", "Pontos", "Meta", "Progresso", "Treinos feitos", "Dias verdes", "Dias amarelos", "Dias vermelhos", "Peso médio", "Cintura"], [9, 9, 7, 24, 12, 11, 12, 13, 11, 10])
    for s in range(1, 13):
        r = 4 + s
        wsm.cell(row=r, column=1, value=s)
        wsm.cell(row=r, column=2, value=f"=SUMIF(Diário!$C$5:$C$88,A{r},Diário!$J$5:$J$88)")
        wsm.cell(row=r, column=3, value=15)
        wsm.cell(row=r, column=4, value=f'=REPT("█",B{r})&REPT("░",MAX(0,21-B{r}))')
        wsm.cell(row=r, column=5, value=f'=COUNTIFS(Diário!$C$5:$C$88,A{r},Diário!$E$5:$E$88,"S")')
        for j, letra in zip((6, 7, 8), "VAR"):
            wsm.cell(row=r, column=j, value=f'=COUNTIFS(Diário!$C$5:$C$88,A{r},Diário!$D$5:$D$88,"{letra}")')
        wsm.cell(row=r, column=9, value=f'=IF(Medidas!B{5+s}="","",Medidas!B{5+s})')
        wsm.cell(row=r, column=10, value=f'=IF(Medidas!C{5+s}="","",Medidas!C{5+s})')
        wsm.cell(row=r, column=4).font = Font(name="DejaVu Sans Mono", size=9, color=LARANJA)
    estilo_linhas(wsm, 5, 16, 10)
    for r in range(5, 17):
        wsm.cell(row=r, column=4).font = Font(name="DejaVu Sans Mono", size=9, color=LARANJA)
    wsm.conditional_formatting.add("B5:B16", CellIsRule(operator="greaterThanOrEqual", formula=["15"], fill=PatternFill("solid", fgColor=VERDE), font=Font(bold=True)))

    out = os.path.join(RAIZ, "02-bonus", "Bonus-Painel-de-Acompanhamento.xlsx")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    wb.save(out)
    print("XLSX ", os.path.relpath(out, RAIZ))


# ---------------------------------------------------------------- CONTROLE DE ANÚNCIOS
def anuncios():
    wb = Workbook()
    wp = wb.active
    wp.title = "Premissas"
    titulo(wp, "Premissas e ponto de equilíbrio", "Troque as células amarelas se algum número mudar. Todas as contas se refazem sozinhas.")
    cabecalho(wp, 4, ["Premissa", "Valor", "Fonte / observação"], [44, 12, 70])
    prem = [
        ("Preço do produto (R$)", 47, "Plano do produto"),
        ("Taxa da plataforma (%)", 0.099, "Hotmart: 9,9% + R$ 2,49 por venda. Kiwify: 8,99% + R$ 2,49"),
        ("Taxa fixa por venda (R$)", 2.49, "Cobrada no produto, no order bump e no upsell"),
        ("Imposto da Meta sobre o anúncio (%)", 0.1215, "Cobrado por cima do valor do gerenciador desde jan/2026"),
        ("Reembolsos (%)", 0.05, "Suposição"),
        ("Preço do order bump (R$)", 24.90, "Depois da Caneta"),
        ("Compradores que levam o bump (%)", 0.25, "Suposição"),
        ("Preço do upsell (R$)", 67, "Biblioteca de vídeos (depois de validar)"),
        ("Compradores que levam o upsell (%)", 0.10, "Suposição"),
        ("Teto de perda do teste (R$, com imposto)", 500, "Regra de parada"),
    ]
    for i, (k, v, obs) in enumerate(prem, 5):
        wp.cell(row=i, column=1, value=k).font = F_NEG
        c = wp.cell(row=i, column=2, value=v)
        c.number_format = "0.00%" if isinstance(v, float) and v < 1 else '"R$" #,##0.00'
        entrada(c)
        wp.cell(row=i, column=3, value=obs).font = F_NOTA
    # B5 preço, B6 taxa%, B7 fixa, B8 imposto, B9 reembolso, B10 bump, B11 %bump, B12 upsell, B13 %upsell, B14 teto
    cabecalho(wp, 17, ["O que você vende", "Sobra por cliente", "Custo máximo por venda no gerenciador para empatar"])
    liq = lambda p: f"(({p})*(1-$B$6)-$B$7)*(1-$B$9)"
    calc = [
        ("Só o produto", f"={liq('$B$5')}"),
        ("Produto + order bump", f"={liq('$B$5')}+{liq('$B$10')}*$B$11"),
        ("Produto + order bump + upsell", f"={liq('$B$5')}+{liq('$B$10')}*$B$11+{liq('$B$12')}*$B$13"),
    ]
    for i, (k, f) in enumerate(calc, 18):
        wp.cell(row=i, column=1, value=k).font = F_NEG
        wp.cell(row=i, column=2, value=f).number_format = '"R$" #,##0.00'
        c = wp.cell(row=i, column=3, value=f"=B{i}/(1+$B$8)")
        c.number_format = '"R$" #,##0.00'
        c.font = Font(name="Inter", size=11, bold=True, color=LARANJA)
    estilo_linhas(wp, 18, 20, 3)
    wp["A22"] = "Regra prática: cada venda pode custar no máximo uns R$ 38 no gerenciador (produto + bump). Abaixo disso, dá lucro."
    wp["A22"].font = F_NEG

    # Diário
    wd = wb.create_sheet("Diário")
    titulo(wd, "Controle diário por criativo", "Copie os números do Gerenciador de Anúncios e da plataforma todo dia. Amarelo = você preenche.")
    cols = ["Data", "Criativo", "Gasto no gerenciador", "Imposto", "Gasto total", "Impressões", "Cliques no link", "Visitas à página",
            "Checkouts iniciados", "Vendas", "Bumps", "CPM", "CTR (link)", "Visita → checkout", "Checkout → venda", "Custo por venda (gerenciador)"]
    cabecalho(wd, 4, cols, [11, 18, 12, 10, 11, 12, 10, 10, 11, 8, 8, 10, 10, 11, 11, 14])
    criativos = ["C1 · Dado (gancho 3)", "C2 · Identificação (gancho 5)", "C3 · Começo de ano (gancho 6)"]
    d0 = date(2026, 12, 15)
    r = 5
    for d in range(48):  # 15/dez a 31/jan
        for cr in criativos:
            wd.cell(row=r, column=1, value=d0 + timedelta(days=d)).number_format = "DD/MM/YY"
            wd.cell(row=r, column=2, value=cr)
            for j in (3, 6, 7, 8, 9, 10, 11):
                entrada(wd.cell(row=r, column=j))
            wd.cell(row=r, column=4, value=f'=IF(C{r}="","",C{r}*Premissas!$B$8)')
            wd.cell(row=r, column=5, value=f'=IF(C{r}="","",C{r}+D{r})')
            wd.cell(row=r, column=12, value=f'=IF(OR(F{r}="",F{r}=0),"",C{r}/F{r}*1000)')
            wd.cell(row=r, column=13, value=f'=IF(OR(F{r}="",F{r}=0),"",G{r}/F{r})')
            wd.cell(row=r, column=14, value=f'=IF(OR(H{r}="",H{r}=0),"",I{r}/H{r})')
            wd.cell(row=r, column=15, value=f'=IF(OR(I{r}="",I{r}=0),"",J{r}/I{r})')
            wd.cell(row=r, column=16, value=f'=IF(OR(J{r}="",J{r}=0),"",C{r}/J{r})')
            for j, fmt in zip((3, 4, 5, 12, 16), ['"R$" #,##0.00'] * 5):
                wd.cell(row=r, column=j).number_format = fmt
            for j in (13, 14, 15):
                wd.cell(row=r, column=j).number_format = "0.0%"
            r += 1
    ult = r - 1
    estilo_linhas(wd, 5, ult, len(cols))
    for rr in range(5, ult + 1):
        for j in (3, 6, 7, 8, 9, 10, 11):
            entrada(wd.cell(row=rr, column=j))
        if (rr - 5) // 3 % 2 == 1:
            for j in (1, 2):
                wd.cell(row=rr, column=j).fill = P_CINZA
    wd.freeze_panes = "C5"
    wd.auto_filter.ref = f"A4:P{ult}"

    # Por criativo + regras
    wr = wb.create_sheet("Regras de parada", 1)
    titulo(wr, "Regras de parada", "Atualiza sozinha a partir da aba Diário.")
    cabecalho(wr, 4, ["Criativo", "Gasto (gerenciador)", "Gasto total", "Vendas", "Custo por venda", "CTR", "Visita → checkout", "Status", "Onde está o problema"],
              [30, 14, 12, 8, 13, 9, 12, 34, 46])
    D = f"Diário!$B$5:$B${ult}"
    for i, cr in enumerate(criativos, 5):
        s = lambda col: f"SUMIF({D},A{i},Diário!${col}$5:${col}${ult})"
        wr.cell(row=i, column=1, value=cr).font = F_NEG
        wr.cell(row=i, column=2, value=f"={s('C')}").number_format = '"R$" #,##0.00'
        wr.cell(row=i, column=3, value=f"={s('E')}").number_format = '"R$" #,##0.00'
        wr.cell(row=i, column=4, value=f"={s('J')}")
        wr.cell(row=i, column=5, value=f'=IF(D{i}=0,"",B{i}/D{i})').number_format = '"R$" #,##0.00'
        wr.cell(row=i, column=6, value=f'=IF({s("F")}=0,"",{s("G")}/{s("F")})').number_format = "0.0%"
        wr.cell(row=i, column=7, value=f'=IF({s("H")}=0,"",{s("I")}/{s("H")})').number_format = "0.0%"
        wr.cell(row=i, column=8, value=(
            f'=IF(B{i}=0,"Ainda sem dados",IF(AND(B{i}>=47,D{i}=0),"PAUSAR: R$ 47 sem venda",'
            f'IF(AND(B{i}>=100,E{i}>60),"PAUSAR: venda acima de R$ 60",IF(AND(D{i}>0,E{i}<=38),"Dentro da meta (até R$ 38)","Observando"))))'))
        wr.cell(row=i, column=9, value=(
            f'=IF(F{i}="","",IF(F{i}<0.01,"Menos de 1% de cliques: problema no criativo",'
            f'IF(AND(G{i}<>"",G{i}<0.1),"Menos de 10% vão ao checkout: problema na página",'
            f'IF(AND({s("I")}>=5,D{i}=0),"Checkout sem compra: preço, confiança ou checkout","Sem alerta"))))'))
    estilo_linhas(wr, 5, 7, 9)
    wr.conditional_formatting.add("H5:H7", FormulaRule(formula=['LEFT(H5,6)="PAUSAR"'], fill=PatternFill("solid", fgColor=VERMELHO), font=Font(bold=True)))
    wr.conditional_formatting.add("H5:H7", FormulaRule(formula=['LEFT(H5,6)="Dentro"'], fill=PatternFill("solid", fgColor=VERDE), font=Font(bold=True)))

    wr["A10"], wr["B10"] = "Gasto total do teste (com imposto)", f"=SUM(Diário!E5:E{ult})"
    wr["A11"], wr["B11"] = "Sobra do teto de R$ 500", "=Premissas!B14-B10"
    wr["A12"], wr["B12"] = "Vendas totais", f"=SUM(Diário!J5:J{ult})"
    wr["A13"], wr["B13"] = "Custo por venda geral (gerenciador)", f'=IF(B12=0,"",SUM(Diário!C5:C{ult})/B12)'
    wr["A14"], wr["B14"] = "Status do teste", '=IF(B11<=0,IF(B12=0,"PARAR: teto atingido sem resultado","Teto atingido: decidir com a regra de janeiro"),"Em andamento")'
    wr["A15"], wr["B15"] = "Decisão de janeiro", (
        '=IF(B12=0,"Sem vendas ainda",IF(B13<=38,"ESCALAR: aumentar a verba de 20% a 30% a cada 2 ou 3 dias",'
        'IF(B13<=50,"SEGURAR: não aumentar; melhorar página, bump e upsell",'
        'IF(AND(B13>60,SUM(Diário!C5:C' + str(ult) + ')>=400),"PARAR: trocar ângulo ou oferta","Observando: custo acima de R$ 50; decidir ao chegar a R$ 400 gastos"))))')
    for rr in range(10, 16):
        wr.cell(row=rr, column=1).font = F_NEG
        wr.cell(row=rr, column=2).font = Font(name="Inter", size=10, bold=True, color=LARANJA)
    for a in ("B10", "B11", "B13"):
        wr[a].number_format = '"R$" #,##0.00'
    wr["A17"] = ("Regras: teto de R$ 500 com imposto. Por criativo: gastou R$ 47 sem venda, pausa; gastou R$ 100 com venda custando mais de R$ 60, pausa. "
                 "Janeiro: venda até R$ 38, aumentar 20–30% a cada 2–3 dias; entre R$ 38 e R$ 50, não aumentar e melhorar página, bump e upsell; "
                 "acima de R$ 60 depois de R$ 400 gastos, parar e trocar ângulo ou oferta.")
    wr["A17"].font = F_NOTA
    wr["A17"].alignment = Alignment(wrap_text=True, vertical="top")
    wr.merge_cells("A17:I19")

    # Cenários
    wc = wb.create_sheet("Cenários")
    titulo(wc, "Cenários", "Mesmos cenários do plano, com a perda entre o clique e a visita à página explícita.")
    cabecalho(wc, 4, ["Cenário", "CPM (R$)", "CTR no anúncio", "Clique → visita", "Conversão da página", "Custo por venda (gerenciador)", "Lucro por venda (produto + bump)"],
              [12, 10, 12, 13, 15, 18, 20])
    cen = [("Ruim", 30, .01, .75, .015), ("Médio", 22, .015, .75, .02), ("Bom", 15, .02, .80, .03), ("Muito bom", 12, .025, .857, .04)]
    for i, (n, cpm, ctr, vis, conv) in enumerate(cen, 5):
        wc.cell(row=i, column=1, value=n).font = F_NEG
        for j, (v, fmt) in enumerate([(cpm, '"R$" #,##0'), (ctr, "0.0%"), (vis, "0%"), (conv, "0.0%")], 2):
            c = wc.cell(row=i, column=j, value=v)
            c.number_format = fmt
            entrada(c)
        wc.cell(row=i, column=6, value=f"=B{i}/(1000*C{i}*D{i}*E{i})").number_format = '"R$" #,##0'
        wc.cell(row=i, column=7, value=f"=Premissas!$B$19-F{i}*(1+Premissas!$B$8)").number_format = '"R$" #,##0;[Red]-"R$" #,##0'
    estilo_linhas(wc, 5, 8, 7)
    wc["A10"] = ("Transparência: a tabela do plano não mostrava a coluna \"clique → visita\" (nem todo clique carrega a página). Para chegar aos mesmos custos do plano, "
                 "ela fica entre 75% e 86%. Meça a sua real comparando cliques no link com visualizações da página de destino no gerenciador.")
    wc["A10"].font = F_NOTA
    wc["A10"].alignment = Alignment(wrap_text=True, vertical="top")
    wc.merge_cells("A10:G12")
    wc["A14"] = "Referências: página de infoproduto costuma converter de 1% a 3%; mil impressões em Reels e Stories custam de R$ 8 a R$ 20 (fontes no plano do produto)."
    wc["A14"].font = F_NOTA

    out = os.path.join(RAIZ, "06-anuncios", "Controle-Diario-Anuncios.xlsx")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    wb.save(out)
    print("XLSX ", os.path.relpath(out, RAIZ))


if __name__ == "__main__":
    planilha_treino()
    painel()
    anuncios()
