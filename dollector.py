import json
import os
import tkinter as tk
from tkinter import filedialog, messagebox, ttk
from urllib.request import urlopen

DATA_FILE = "kolekcja.json"
FALLBACK_URL = (
    "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/"
    "c81de9d7-c25c-4367-867d-f701dc88e0d2/df49t2h-3be3db93-9286-4863-b76f-2f2c28d5f213.jpg"
    "/v1/fill/w_1280,h_720,q_75,strp/frankie_wallpaper_monster_high_by_thevalheryasr_df49t2h-fullview.jpg"
    "?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mL2M4MWRlOWQ3LWMyNWMtNDM2Ny04NjdkLWY3MDFkYzg4ZTBkMi9kZjQ5dDJoLTNiZTNkYjkzLTkyODYtNDg2My1iNzZmLTJmMmMyOGQ1ZjIxMy5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.AqGORwhKETyNHmWnLm049cj8CqSsMRljD-FAsjGZnqs"
)

CATALOG = [
    {"id": "2010-basic-frankie", "name": "Frankie Stein (z pieskiem Watzitem)", "series": "Basic – Fala 1", "year": "2010", "gen": "G1"},
    {"id": "2010-basic-draculaura", "name": "Draculaura (z nietoperzem Count Fabulousem)", "series": "Basic – Fala 1", "year": "2010", "gen": "G1"},
    {"id": "2010-basic-clawdeen", "name": "Clawdeen Wolf (z kotkiem Crescentem)", "series": "Basic – Fala 1", "year": "2010", "gen": "G1"},
    {"id": "2010-basic-lagoona", "name": "Lagoona Blue (z piranią Neptuną)", "series": "Basic – Fala 1", "year": "2010", "gen": "G1"},
    {"id": "2022-creepro-frankie", "name": "Frankie Stein (Creeproduction)", "series": "Boo-riginal Creeproduction – Fala 1", "year": "2022", "gen": "G1"},
    {"id": "2023-skul-elvira", "name": "Elvira, Mistress of the Dark", "series": "SKULLECTOR", "year": "2023", "gen": "Collector"},
    {"id": "2025-g3-ssb-draculaura", "name": "Draculaura", "series": "G3 – Scary Sweet Birthday", "year": "2025", "gen": "G3"},
    {"id": "2026-g3-cr2-frankie", "name": "Frankie Stein", "series": "G3 – Core Refresh 2", "year": "2026", "gen": "G3"},
]


class DollectorApp(tk.Tk):
    def __init__(self):
        super().__init__()
        self.title("DOLLECTOR")
        self.geometry("980x620")
        self.configure(bg="#121212")

        self.dolls = self.load_dolls()
        self.photo_cache = {}

        self._setup_styles()
        self._build_ui()
        self.refresh_catalog()
        self.refresh_collection()

    def _setup_styles(self):
        style = ttk.Style(self)
        style.theme_use("clam")
        style.configure("TNotebook", background="#121212", borderwidth=0)
        style.configure("TNotebook.Tab", background="#2b2b2b", foreground="#ffffff", padding=[14, 8])
        style.map("TNotebook.Tab", background=[("selected", "#e91e63")])
        style.configure("Treeview", background="#1e1e1e", foreground="#ffffff", fieldbackground="#1e1e1e", rowheight=28)
        style.configure("Treeview.Heading", background="#2b2b2b", foreground="#e91e63", font=("Segoe UI", 10, "bold"))

    def load_dolls(self):
        if os.path.exists(DATA_FILE):
            try:
                with open(DATA_FILE, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    if isinstance(data, list):
                        return data
            except Exception:
                pass
        return []

    def save_dolls(self):
        with open(DATA_FILE, "w", encoding="utf-8") as f:
            json.dump(self.dolls, f, ensure_ascii=False, indent=2)

    def _build_ui(self):
        header = tk.Label(self, text="DOLLECTOR", bg="#121212", fg="#e91e63", font=("Segoe UI", 22, "bold"))
        header.pack(pady=(12, 6))

        notebook = ttk.Notebook(self)
        notebook.pack(fill="both", expand=True, padx=14, pady=(0, 14))

        self.tab_catalog = tk.Frame(notebook, bg="#121212")
        self.tab_collection = tk.Frame(notebook, bg="#121212")
        self.tab_add = tk.Frame(notebook, bg="#121212")

        notebook.add(self.tab_catalog, text="Katalog lalek")
        notebook.add(self.tab_collection, text="Moja kolekcja i życzenia")
        notebook.add(self.tab_add, text="Dodaj własną")

        self._build_catalog_tab()
        self._build_collection_tab()
        self._build_add_tab()

    def _build_catalog_tab(self):
        top = tk.Frame(self.tab_catalog, bg="#1e1e1e", padx=12, pady=10)
        top.pack(fill="x", pady=(8, 8))

        tk.Label(top, text="Szukaj:", bg="#1e1e1e", fg="#aaaaaa").pack(side="left")
        self.search_var = tk.StringVar()
        self.search_var.trace_add("write", lambda *_: self.refresh_catalog())
        tk.Entry(top, textvariable=self.search_var, bg="#2b2b2b", fg="#fff", insertbackground="#fff", width=28).pack(side="left", padx=6)

        tk.Label(top, text="Generacja:", bg="#1e1e1e", fg="#aaaaaa").pack(side="left", padx=(10, 0))
        self.gen_var = tk.StringVar(value="all")
        gen_cb = ttk.Combobox(top, textvariable=self.gen_var, values=["all", "G1", "G2", "G3", "Collector"], width=10, state="readonly")
        gen_cb.pack(side="left", padx=6)
        gen_cb.bind("<<ComboboxSelected>>", lambda *_: self.refresh_catalog())

        cols = ("name", "series", "gen", "year", "status")
        self.cat_tree = ttk.Treeview(self.tab_catalog, columns=cols, show="headings")
        for col, text, w in [
            ("name", "Postać", 340),
            ("series", "Seria", 280),
            ("gen", "Linia", 90),
            ("year", "Rok", 80),
            ("status", "Status", 140),
        ]:
            self.cat_tree.heading(col, text=text)
            self.cat_tree.column(col, width=w)
        self.cat_tree.pack(fill="both", expand=True)

        btns = tk.Frame(self.tab_catalog, bg="#121212", pady=8)
        btns.pack(fill="x")
        tk.Button(btns, text="+ Lista życzeń", bg="#f57c00", fg="#fff", relief="flat", padx=14, pady=6, command=lambda: self.set_from_catalog("wishlist")).pack(side="left", padx=(0, 8))
        tk.Button(btns, text="+ W kolekcji", bg="#2e7d32", fg="#fff", relief="flat", padx=14, pady=6, command=lambda: self.set_from_catalog("owned")).pack(side="left")

    def _build_collection_tab(self):
        top = tk.Frame(self.tab_collection, bg="#1e1e1e", padx=12, pady=10)
        top.pack(fill="x", pady=(8, 8))

        self.filter_var = tk.StringVar(value="all")
        for label, val in [("Wszystkie", "all"), ("Lista życzeń", "wishlist"), ("W kolekcji", "owned")]:
            tk.Radiobutton(
                top, text=label, variable=self.filter_var, value=val,
                bg="#1e1e1e", fg="#fff", selectcolor="#e91e63", activebackground="#1e1e1e",
                command=self.refresh_collection
            ).pack(side="left", padx=8)

        tk.Button(top, text="Eksportuj JSON", bg="#333", fg="#fff", relief="flat", padx=10, command=self.export_json).pack(side="right", padx=4)
        tk.Button(top, text="Importuj JSON", bg="#333", fg="#fff", relief="flat", padx=10, command=self.import_json).pack(side="right", padx=4)

        cols = ("name", "series", "status", "image")
        self.col_tree = ttk.Treeview(self.tab_collection, columns=cols, show="headings")
        for col, text, w in [
            ("name", "Postać", 320),
            ("series", "Seria", 260),
            ("status", "Status", 130),
            ("image", "URL zdjęcia", 240),
        ]:
            self.col_tree.heading(col, text=text)
            self.col_tree.column(col, width=w)
        self.col_tree.pack(fill="both", expand=True)

        btns = tk.Frame(self.tab_collection, bg="#121212", pady=8)
        btns.pack(fill="x")
        tk.Button(btns, text="Usuń zaznaczone", bg="#d32f2f", fg="#fff", relief="flat", padx=14, pady=6, command=self.delete_selected).pack(side="left")

    def _build_add_tab(self):
        form = tk.Frame(self.tab_add, bg="#1e1e1e", padx=24, pady=24)
        form.pack(fill="x", pady=16, padx=60)

        def row(label):
            tk.Label(form, text=label, bg="#1e1e1e", fg="#aaaaaa", anchor="w").pack(fill="x")
            entry = tk.Entry(form, bg="#2b2b2b", fg="#fff", insertbackground="#fff")
            entry.pack(fill="x", pady=(2, 12), ipady=5)
            return entry

        self.name_entry = row("Nazwa postaci")
        self.series_entry = row("Seria")
        self.image_entry = row("URL zdjęcia (opcjonalnie)")
        self.image_entry.insert(0, FALLBACK_URL)

        tk.Label(form, text="Status", bg="#1e1e1e", fg="#aaaaaa", anchor="w").pack(fill="x")
        self.status_cb = ttk.Combobox(form, values=["wishlist", "owned"], state="readonly")
        self.status_cb.set("wishlist")
        self.status_cb.pack(fill="x", pady=(2, 16))

        tk.Button(form, text="Dodaj lalkę", bg="#e91e63", fg="#fff", font=("Segoe UI", 10, "bold"), relief="flat", pady=8, command=self.add_custom).pack(fill="x")

    def _find_match(self, item):
        return next((d for d in self.dolls if d.get("catalogId") == item["id"]), None)

    def refresh_catalog(self):
        q = self.search_var.get().strip().lower()
        gen = self.gen_var.get()
        self.cat_tree.delete(*self.cat_tree.get_children())

        for item in CATALOG:
            if gen != "all" and item["gen"] != gen:
                continue
            if q and q not in item["name"].lower() and q not in item["series"].lower():
                continue
            match = self._find_match(item)
            status = "W kolekcji" if match and match.get("status") == "owned" else (
                "Na liście życzeń" if match and match.get("status") == "wishlist" else "Nie dodano"
            )
            self.cat_tree.insert("", "end", iid=item["id"], values=(item["name"], item["series"], item["gen"], item["year"], status))

    def refresh_collection(self):
        flt = self.filter_var.get()
        self.col_tree.delete(*self.col_tree.get_children())
        for idx, d in enumerate(self.dolls):
            if flt != "all" and d.get("status") != flt:
                continue
            status = "W kolekcji" if d.get("status") == "owned" else "Lista życzeń"
            self.col_tree.insert("", "end", iid=str(idx), values=(d.get("name", ""), d.get("series", ""), status, d.get("image", FALLBACK_URL)))

    def set_from_catalog(self, status):
        sel = self.cat_tree.selection()
        if not sel:
            return
        item_id = sel[0]
        item = next((c for c in CATALOG if c["id"] == item_id), None)
        if not item:
            return

        match = self._find_match(item)
        if match:
            match["status"] = status
        else:
            self.dolls.append({
                "catalogId": item["id"],
                "name": item["name"],
                "series": item["series"],
                "status": status,
                "image": FALLBACK_URL,
            })
        self.save_dolls()
        self.refresh_catalog()
        self.refresh_collection()

    def add_custom(self):
        name = self.name_entry.get().strip()
        if not name:
            messagebox.showwarning("Brak nazwy", "Wpisz nazwę postaci.")
            return
        self.dolls.append({
            "name": name,
       "series": self.series_entry.get().strip() or "Nieokreślona",
            "status": self.status_cb.get(),
            "image": self.image_entry.get().strip() or FALLBACK_URL,
        })
        self.save_dolls()
        self.name_entry.delete(0, "end")
        self.series_entry.delete(0, "end")
        self.refresh_catalog()
        self.refresh_collection()
        messagebox.showinfo("Dodano", f"Dodano: {name}")

    def delete_selected(self):
        sel = self.col_tree.selection()
        if not sel:
            return
        indices = sorted((int(i) for i in sel), reverse=True)
        for i in indices:
            if 0 <= i < len(self.dolls):
                self.dolls.pop(i)
        self.save_dolls()
        self.refresh_catalog()
        self.refresh_collection()

    def export_json(self):
        path = filedialog.asksaveasfilename(defaultextension=".json", filetypes=[("JSON", "*.json")], initialfile="dollector-kolekcja.json")
        if path:
            with open(path, "w", encoding="utf-8") as f:
                json.dump(self.dolls, f, ensure_ascii=False, indent=2)

    def import_json(self):
        path = filedialog.askopenfilename(filetypes=[("JSON", "*.json")])
        if not path:
            return
        try:
            with open(path, "r", encoding="utf-8") as f:
                data = json.load(f)
            if not isinstance(data, list):
                raise ValueError
            self.dolls = data
            self.save_dolls()
            self.refresh_catalog()
            self.refresh_collection()
        except Exception:
            messagebox.showerror("Błąd", "Niepoprawny plik JSON.")


if __name__ == "__main__":
    DollectorApp().mainloop()
