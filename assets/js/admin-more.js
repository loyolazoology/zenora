/* ZENORA 26 | admin-more.js : the staff portal tabs added in Part 3. Loaded by admin.html. */
window.ZADMIN_EXTRA = function (h) {
  const { A, table, csv, formHtml, readForm, ok, bad, TF, E, $, panel } = h;
  const evOpts = async () => (await A("a_events")).map((e) => `<option value="${E(e.event_id)}">${E((e.creative_title || e.name) + " (" + e.type + ")")}</option>`).join("");
  const dl = (cols, rows, name) => `<button class="btn btn-outline btn-sm" data-dl="${name}">Download CSV</button>`;

  /* ---------- schedule (programme items; competitions come from Events) ---------- */
  async function tSchedule() {
    let rows = await A("a_program");
    const SPEC = [{ k: "title", l: "Programme item", s: "For example Inauguration, Lunch, Valedictory" }, { k: "date", l: "Date", t: "date" }, { k: "start", l: "Start time", t: "time" }, { k: "end", l: "End time", t: "time" }, { k: "venue", l: "Venue" }];
    function draw() {
      panel.innerHTML = `<p class="page-sub">Competition timings come from the Events tab. Add the rest of the day here. The public Schedule page merges both and has a print button.</p><p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="add">Add item</button> <a class="btn btn-outline btn-sm" href="schedule.html" target="_blank">Open public schedule</a></p><div id="editor"></div>` +
        table([{ h: "When", f: (r) => E([r.date, r.start + (r.end ? " to " + r.end : "")].join(" ")) }, { h: "Item", k: "title" }, { h: "Venue", k: "venue" }, { h: "", f: (r, i) => `<button class="btn btn-outline btn-sm" data-e="${i}">Edit</button> <button class="btn btn-danger btn-sm" data-x="${i}">Delete</button>` }], rows);
      $("add").onclick = () => edit({}, "");
      panel.querySelectorAll("[data-e]").forEach((b) => (b.onclick = () => { const r = rows[b.dataset.e]; edit(r, r.slot_id); }));
      panel.querySelectorAll("[data-x]").forEach((b) => (b.onclick = async () => { if (!confirm("Delete this item?")) return; try { rows = await A("a_programDelete", { slot_id: rows[b.dataset.x].slot_id }); draw(); } catch (e) { bad(e); } }));
    }
    function edit(v, id) {
      $("editor").innerHTML = `<div class="card form" style="margin-bottom:20px">${formHtml(SPEC, v)}<div><button class="btn btn-forest" id="save">Save</button> <button class="btn btn-outline" id="cancel">Close</button></div></div>`;
      $("cancel").onclick = () => ($("editor").innerHTML = "");
      $("save").onclick = async () => { try { rows = await A("a_programSave", { slot_id: id, ...readForm(SPEC) }); ok("Saved."); draw(); } catch (e) { bad(e); } };
    }
    draw();
  }

  /* ---------- announcements ---------- */
  async function tAnn() {
    let rows = await A("a_ann");
    const SPEC = [{ k: "title", l: "Title" }, { k: "body", l: "Text", t: "area" }, { k: "date", l: "Date", t: "date" }, { k: "visible", l: "Show on the home page", t: "select", o: TF }];
    function draw() {
      panel.innerHTML = `<p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="add">Add announcement</button></p><div id="editor"></div>` +
        table([{ h: "Date", k: "date" }, { h: "Title", f: (r) => `<strong>${E(r.title)}</strong><br><small>${E(r.body)}</small>` }, { h: "Shown", f: (r) => (r.visible ? "Yes" : "No") }, { h: "", f: (r, i) => `<button class="btn btn-outline btn-sm" data-e="${i}">Edit</button> <button class="btn btn-danger btn-sm" data-x="${i}">Delete</button>` }], rows);
      $("add").onclick = () => edit({ visible: "TRUE" }, "");
      panel.querySelectorAll("[data-e]").forEach((b) => (b.onclick = () => { const r = rows[b.dataset.e]; edit({ ...r, visible: r.visible ? "TRUE" : "FALSE" }, r.id); }));
      panel.querySelectorAll("[data-x]").forEach((b) => (b.onclick = async () => { if (!confirm("Delete this announcement?")) return; try { rows = await A("a_annDelete", { id: rows[b.dataset.x].id }); draw(); } catch (e) { bad(e); } }));
    }
    function edit(v, id) {
      $("editor").innerHTML = `<div class="card form" style="margin-bottom:20px">${formHtml(SPEC, v)}<div><button class="btn btn-forest" id="save">Save</button> <button class="btn btn-outline" id="cancel">Close</button></div></div>`;
      $("cancel").onclick = () => ($("editor").innerHTML = "");
      $("save").onclick = async () => { try { rows = await A("a_annSave", { id, ...readForm(SPEC) }); ok("Saved."); draw(); } catch (e) { bad(e); } };
    }
    draw();
  }

  /* ---------- contacts ---------- */
  async function tContacts() {
    let rows = await A("a_contacts");
    const SPEC = [{ k: "role", l: "Role", s: "For example Department Secretary, Cultural Secretary, Joint Cultural Secretary, Technical Team, General enquiries" }, { k: "name", l: "Name" }, { k: "phone", l: "Mobile number" }, { k: "email", l: "Email", t: "email" }, { k: "visible", l: "Show on the Contact page", t: "select", o: TF }];
    function draw() {
      panel.innerHTML = `<p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="add">Add contact</button></p><div id="editor"></div>` +
        table([{ h: "Role", k: "role" }, { h: "Name", k: "name" }, { h: "Phone", k: "phone" }, { h: "Email", k: "email" }, { h: "Shown", f: (r) => (r.visible ? "Yes" : "No") }, { h: "", f: (r, i) => `<button class="btn btn-outline btn-sm" data-e="${i}">Edit</button> <button class="btn btn-danger btn-sm" data-x="${i}">Delete</button>` }], rows);
      $("add").onclick = () => edit({ visible: "TRUE" }, "");
      panel.querySelectorAll("[data-e]").forEach((b) => (b.onclick = () => { const r = rows[b.dataset.e]; edit({ ...r, visible: r.visible ? "TRUE" : "FALSE" }, r.id); }));
      panel.querySelectorAll("[data-x]").forEach((b) => (b.onclick = async () => { if (!confirm("Delete this contact?")) return; try { rows = await A("a_contactDelete", { id: rows[b.dataset.x].id }); draw(); } catch (e) { bad(e); } }));
    }
    function edit(v, id) {
      $("editor").innerHTML = `<div class="card form" style="margin-bottom:20px">${formHtml(SPEC, v)}<div><button class="btn btn-forest" id="save">Save</button> <button class="btn btn-outline" id="cancel">Close</button></div></div>`;
      $("cancel").onclick = () => ($("editor").innerHTML = "");
      $("save").onclick = async () => { try { rows = await A("a_contactSave", { id, ...readForm(SPEC) }); ok("Saved."); draw(); } catch (e) { bad(e); } };
    }
    draw();
  }

  /* ---------- HoD invitations ---------- */
  async function tInv() {
    let rows = await A("a_inv");
    function draw() {
      panel.innerHTML = `<p class="page-sub">Paste one HoD per line: <strong>HoD name, department, college, email</strong>. Each invitation email is sent once; the log shows sent or failed.</p>
        <div class="field"><textarea id="paste" rows="5" placeholder="Dr. A Kumar, Zoology, Sample College A, hod@example.edu"></textarea></div>
        <p style="margin-bottom:16px"><button class="btn btn-forest btn-sm" id="addb">Add to list</button> <button class="btn btn-outline btn-sm" id="send">Send all pending</button></p>` +
        table([{ h: "HoD", f: (r) => `<strong>${E(r.hod_name)}</strong><br><small>${E(r.department)}</small>` }, { h: "College", k: "college" }, { h: "Email", k: "email" }, { h: "Status", f: (r) => E(r.status) + (r.error ? "<br><small>" + E(r.error) + "</small>" : "") }, { h: "Sent", f: (r) => E(String(r.sent_at).replace("T", " ")) }, { h: "", f: (r, i) => `<button class="btn btn-outline btn-sm" data-s="${i}">${r.status === "sent" ? "Send again" : "Send"}</button>` }], rows);
      $("addb").onclick = async () => {
        const list = $("paste").value.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const p = l.split(",").map((x) => x.trim()); return { hod_name: p[0], department: p[1], college: p[2], email: p[3] }; });
        try { const r = await A("a_invAdd", { rows: list }); rows = r.rows; ok(r.added + " added." + (r.skipped.length ? " Skipped: " + r.skipped.join("; ") : "")); draw(); } catch (e) { bad(e); }
      };
      $("send").onclick = async () => { if (!confirm("Send the invitation to every pending HoD?")) return; try { const r = await A("a_invSend", {}); rows = r.rows; ok(r.queued + " invitation(s) queued; they are sent within a few minutes."); draw(); } catch (e) { bad(e); } };
      panel.querySelectorAll("[data-s]").forEach((b) => (b.onclick = async () => { try { const r = await A("a_invSend", { inv_ids: [rows[b.dataset.s].inv_id] }); rows = r.rows; ok("Queued."); draw(); } catch (e) { bad(e); } }));
    }
    draw();
  }

  /* ---------- volunteers ---------- */
  async function tVol() {
    const [vols, evs] = await Promise.all([A("a_volunteers"), A("a_events")]);
    panel.innerHTML = `<p class="page-sub">Tick the events each volunteer looks after. A volunteer can scan attendance and enter marks only for those events. Create volunteer accounts in the Staff tab.</p>` +
      (vols.length ? vols.map((v, i) => `<div class="card" style="margin-bottom:16px"><strong>${E(v.name)}</strong> <small>${E(v.email)} (${E(v.role)})</small><div class="opts" style="margin-top:8px;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))">${evs.map((e) => `<label><input type="checkbox" data-v="${i}" value="${E(e.event_id)}" ${v.event_ids.includes(e.event_id) ? "checked" : ""}> ${E(e.creative_title || e.name)}</label>`).join("")}</div><p style="margin-top:10px"><button class="btn btn-forest btn-sm" data-save="${i}">Save for ${E(v.name)}</button></p></div>`).join("") : "<p>No volunteers yet. Add staff with the role volunteer first.</p>");
    panel.querySelectorAll("[data-save]").forEach((b) => (b.onclick = async () => {
      const i = b.dataset.save, ids = [...panel.querySelectorAll(`[data-v="${i}"]:checked`)].map((x) => x.value);
      try { await A("a_volSave", { staff_id: vols[i].staff_id, event_ids: ids }); ok("Saved for " + vols[i].name + "."); } catch (e) { bad(e); }
    }));
  }

  /* ---------- attendance ---------- */
  async function tAtt() {
    panel.innerHTML = `<p style="margin-bottom:12px"><a class="btn btn-forest btn-sm" href="scan.html" target="_blank">Open the scanner</a></p>
      <div class="row narrow"><div class="field"><label for="at">List</label><select id="at"><option value="day">Day entry</option><option value="valedictory">Valedictory</option><option value="event">An event</option></select></div>
      <div class="field hidden" id="aevw"><label for="aev">Event</label><select id="aev">${await evOpts()}</select></div></div>
      <p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="show">Show</button> <button class="btn btn-outline btn-sm hidden" id="dl">Download CSV</button> <span id="sum"></span></p><div id="out"></div>`;
    $("at").onchange = () => $("aevw").classList.toggle("hidden", $("at").value !== "event");
    let last;
    $("show").onclick = async () => {
      try {
        last = await A("a_attendance", { type: $("at").value, event_id: $("aev").value });
        const cols = [{ h: "ID", k: "user_id" }, { h: "Name", k: "name" }, { h: "College", k: "college" }, { h: "Time", f: (r) => E(String(r.time).replace("T", " ")), csv: (r) => r.time }];
        $("sum").textContent = last.present.length + " present" + ($("at").value === "event" ? ", " + last.absent.length + " registered but not marked" : "") + ", " + last.duplicates + " duplicate scan(s)";
        $("out").innerHTML = "<h3>Present</h3>" + table(cols, last.present) + ($("at").value === "event" ? "<h3 style='margin-top:20px'>Registered, not marked present</h3>" + table([{ h: "ID", k: "user_id" }, { h: "Name", k: "name" }, { h: "College", k: "college" }, { h: "Phone", k: "phone" }], last.absent) : "");
        last.cols = cols; $("dl").classList.remove("hidden");
      } catch (e) { bad(e); }
    };
    $("dl").onclick = () => csv("attendance.csv", last.cols, last.present);
  }

  /* ---------- marks ---------- */
  async function tMarks() {
    panel.innerHTML = `<div class="field narrow"><label for="mev">Event</label><select id="mev">${await evOpts()}</select></div><p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="load">Open mark sheet</button></p><div id="ms"></div>`;
    $("load").onclick = load;
    async function load() {
      let d;
      try { d = await A("a_sheet", { event_id: $("mev").value }); } catch (e) { return bad(e); }
      const sh = d.sheet, evId = d.event.event_id;
      let html = `<h3>${E(d.event.creative_title || d.event.name)}</h3><p style="color:var(--muted)">${d.entries.length} entries${sh ? " | " + sh.status : ""}</p>`;
      const critText = sh ? sh.criteria.map((c) => c.name + ": " + c.max).join("\n") : "Content: 10\nPresentation: 10";
      html += `<details ${sh ? "" : "open"} class="card" style="margin-bottom:16px"><summary style="font-weight:700;cursor:pointer">Sheet setup (admin)</summary><div class="form" style="margin-top:12px">
        <div class="field"><label for="crit">Criteria and maximum marks, one per line (Name: max)</label><textarea id="crit" rows="4">${E(critText)}</textarea></div>
        <div class="row"><div class="field"><label for="jud">Number of judges</label><input id="jud" type="number" min="1" max="10" value="${sh ? sh.judges : 1}"></div><div class="field"><label for="rnd">Rounds</label><input id="rnd" type="number" min="1" max="5" value="${sh ? sh.rounds : 1}"></div></div>
        <div class="field"><label for="tb">Tie-break criterion (optional, must match a criterion name)</label><input id="tb" value="${E(sh ? sh.tie_break : "")}"></div>
        <div><button class="btn btn-forest btn-sm" id="savesetup">Save setup</button> ${sh ? `<a class="btn btn-outline btn-sm" href="marksheet-print.html?event=${E(evId)}" target="_blank">Print blank sheet for judges</a>` : ""}</div></div></details>`;
      if (sh) {
        const keys = [];
        for (let r = 1; r <= sh.rounds; r++) sh.criteria.forEach((c) => keys.push({ key: sh.rounds > 1 ? "R" + r + "|" + c.name : c.name, label: (sh.rounds > 1 ? "R" + r + " " : "") + c.name, max: c.max }));
        const judges = Array.from({ length: sh.judges }, (_, i) => "J" + (i + 1));
        const locked = sh.status === "locked";
        html += `<p>${locked ? `<strong>Locked</strong> by ${E(sh.locked_by)}. Only an admin can unlock it. ` : "Type the marks from the judges' paper sheets (use 0, not blank), then press Save and Lock. "}${locked ? '<button class="btn btn-outline btn-sm" id="unlock">Unlock</button>' : ""}</p>
          <div class="table-wrap"><table><thead><tr><th>No.</th><th>Entry</th>${judges.map((j) => keys.map((k) => `<th>${j}<br><small>${E(k.label)} /${k.max}</small></th>`).join("")).join("")}</tr></thead><tbody>
          ${d.entries.map((e) => `<tr><td>${e.no}</td><td><strong>${E(e.label)}</strong><br><small>${E(e.college)}</small></td>${judges.map((j) => keys.map((k) => `<td><input style="width:70px" type="number" min="0" max="${k.max}" step="0.5" data-r="${E(e.entry_ref)}" data-j="${j}" data-k="${E(k.key)}" value="${E((d.marks[e.entry_ref] || {})[j + "|" + k.key] ?? "")}" ${locked ? "disabled" : ""}></td>`).join("")).join("")}</tr>`).join("")}</tbody></table></div>
          ${locked ? "" : `<p style="margin-top:12px"><button class="btn btn-outline" id="savem">Save marks</button> <button class="btn btn-forest" id="lock">Save and lock sheet</button></p>`}`;
        $("ms").innerHTML = html;
        const collect = () => [...panel.querySelectorAll("input[data-r]")].map((i) => ({ entry_ref: i.dataset.r, judge: i.dataset.j, criterion: i.dataset.k, marks: i.value }));
        if ($("savem")) $("savem").onclick = async () => { try { const r = await A("a_marksSave", { event_id: evId, judges, marks: collect() }); ok(r.saved + " marks saved."); } catch (e) { bad(e); } };
        if ($("lock")) $("lock").onclick = async () => { if (!confirm("Lock the sheet? Marks cannot be changed afterwards without an admin.")) return; try { await A("a_marksSave", { event_id: evId, judges, marks: collect() }); await A("a_sheetSubmit", { event_id: evId }); ok("Locked."); load(); } catch (e) { bad(e); } };
        if ($("unlock")) $("unlock").onclick = async () => { try { await A("a_sheetUnlock", { event_id: evId }); ok("Unlocked."); load(); } catch (e) { bad(e); } };
      } else $("ms").innerHTML = html;
      if ($("savesetup")) $("savesetup").onclick = async () => {
        const criteria = $("crit").value.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.lastIndexOf(":"); return { name: l.slice(0, i).trim(), max: Number(l.slice(i + 1)) }; });
        try { await A("a_sheetSave", { event_id: evId, criteria, judges: $("jud").value, rounds: $("rnd").value, tie_break: $("tb").value }); ok("Mark sheet saved."); load(); } catch (e) { bad(e); }
      };
    }
  }

  /* ---------- results ---------- */
  async function tResults() {
    panel.innerHTML = `<div class="field narrow"><label for="rev">Event</label><select id="rev">${await evOpts()}</select></div><p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="load">Open</button> <button class="btn btn-outline btn-sm" id="champ">Overall championship</button></p><div id="rs"></div>`;
    $("load").onclick = load;
    $("champ").onclick = async () => {
      try {
        const c = await A("a_championship");
        $("rs").innerHTML = "<h3>Overall championship (approved and published results)</h3>" + table([{ h: "Rank", k: "rank" }, { h: "College", f: (r) => E(r.college) + (r.tied_with_previous ? " <small>(level with the college above)</small>" : "") }, { h: "Points", k: "points" }, { h: "1st", k: "firsts" }, { h: "2nd", k: "seconds" }, { h: "3rd", k: "thirds" }], c) + "<p style='color:var(--muted);margin-top:8px'>Points: set in Settings. Ties are broken by number of 1st places, then 2nd places.</p>";
      } catch (e) { bad(e); }
    };
    async function load() {
      let r;
      try { r = await A("a_results", { event_id: $("rev").value }); } catch (e) { return bad(e); }
      const id = $("rev").value;
      let html = `<p>Mark sheet: <strong>${E(r.sheet_status)}</strong> | Results: <strong>${E(r.status)}</strong></p><p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="calc">Calculate from marks</button> ${r.status === "draft" ? '<button class="btn btn-forest btn-sm" id="appr">Approve</button>' : ""} ${r.status === "approved" ? '<button class="btn btn-forest btn-sm" id="pub">Publish</button>' : ""} ${r.status === "approved" || r.status === "published" ? '<button class="btn btn-outline btn-sm" id="unpub">Back to draft</button>' : ""}</p>`;
      if (r.ties) html += '<div class="alert alert-warn">There is a tie in the top three. Use the arrows to decide the final order, then press Save order. Approval is blocked until then.</div>';
      html += table([{ h: "Rank", k: "position" }, { h: "Entry", f: (x) => `<strong>${E(x.label)}</strong>${x.tie ? ' <span class="tag">tie</span>' : ""}` }, { h: "College", k: "college" }, { h: "Score", k: "score" }, { h: "Order", f: (x, i) => (r.status === "draft" ? `<button class="btn btn-outline btn-sm" data-up="${i}">Up</button> <button class="btn btn-outline btn-sm" data-dn="${i}">Down</button>` : "") }], r.rows);
      if (r.status === "draft" && r.rows.length) html += '<p style="margin-top:12px"><button class="btn btn-outline btn-sm" id="saveord">Save order</button></p>';
      $("rs").innerHTML = html;
      const act = (btn, name) => { if ($(btn)) $(btn).onclick = async () => { try { await A(name, { event_id: id }); ok("Done."); load(); } catch (e) { bad(e); } }; };
      act("calc", "a_resultsCompute"); act("appr", "a_resultsApprove"); act("pub", "a_resultsPublish"); act("unpub", "a_resultsUnpublish");
      const order = r.rows.map((x) => x.entry_ref);
      const redraw = () => { r.rows = order.map((ref) => r.rows.find((x) => x.entry_ref === ref)); r.rows.forEach((x, i) => (x.position = i + 1)); load.local(); };
      load.local = () => { $("rs").querySelector("tbody").innerHTML = r.rows.map((x, i) => `<tr><td>${x.position}</td><td><strong>${E(x.label)}</strong>${x.tie ? ' <span class="tag">tie</span>' : ""}</td><td>${E(x.college)}</td><td>${E(x.score)}</td><td><button class="btn btn-outline btn-sm" data-up="${i}">Up</button> <button class="btn btn-outline btn-sm" data-dn="${i}">Down</button></td></tr>`).join(""); wire(); };
      const wire = () => {
        $("rs").querySelectorAll("[data-up]").forEach((b) => (b.onclick = () => { const i = +b.dataset.up; if (i > 0) { [order[i - 1], order[i]] = [order[i], order[i - 1]]; redraw(); } }));
        $("rs").querySelectorAll("[data-dn]").forEach((b) => (b.onclick = () => { const i = +b.dataset.dn; if (i < order.length - 1) { [order[i + 1], order[i]] = [order[i], order[i + 1]]; redraw(); } }));
      };
      wire();
      if ($("saveord")) $("saveord").onclick = async () => { try { await A("a_resultsOrder", { event_id: id, order }); ok("Order saved."); load(); } catch (e) { bad(e); } };
    }
  }

  /* ---------- certificate lists ---------- */
  async function tCert() {
    const c = await A("a_cert");
    const pc = [{ h: "Event", k: "event" }, { h: "College", k: "college" }, { h: "Name", k: "name" }, { h: "ID", k: "user_id" }];
    const wc = [{ h: "Event", k: "event" }, { h: "Position", f: (r) => E(["", "1st", "2nd", "3rd"][r.position]), csv: (r) => ["", "1st", "2nd", "3rd"][r.position] }, { h: "Winner", k: "label" }, { h: "College", k: "college" }, { h: "Status", k: "status" }];
    panel.innerHTML = `<p class="page-sub">Read-only lists for the certificate team. Participants are those marked present at their event. Winners appear once results are approved.</p>
      <h3>Winners (1st, 2nd, 3rd) <button class="btn btn-outline btn-sm" id="dw">Download CSV</button></h3>${table(wc, c.winners)}
      <h3 style="margin-top:24px">Participants (marked present at the event) <button class="btn btn-outline btn-sm" id="dp">Download CSV</button></h3>${table(pc, c.participants)}`;
    $("dw").onclick = () => csv("winners.csv", wc, c.winners); $("dp").onclick = () => csv("participants-by-event.csv", pc, c.participants);
  }

  /* ---------- uploads ---------- */
  async function tUploads() {
    panel.innerHTML = `<div class="field narrow"><label for="uev">Online event</label><select id="uev">${await evOpts()}</select></div><p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="load">Show submissions</button></p><div id="us"></div>`;
    $("load").onclick = async () => {
      try { const rows = await A("a_uploads", { event_id: $("uev").value }); $("us").innerHTML = table([{ h: "College", k: "college" }, { h: "Name", k: "name" }, { h: "Team", k: "team" }, { h: "Type", k: "file_type" }, { h: "Uploaded", f: (r) => E(String(r.uploaded_at).replace("T", " ")) }, { h: "Open", f: (r) => (r.url ? `<a href="${E(r.url)}" target="_blank" rel="noopener">Open</a>` : "") }], rows); } catch (e) { bad(e); }
    };
  }

  /* ---------- feedback builder ---------- */
  async function tFeedback() {
    let forms = await A("a_fbForms");
    const evs = await evOpts();
    const toLines = (qs) => qs.map((q) => [q.type, q.text, q.options.join("; ")].join(" | ").replace(/ \| $/, "")).join("\n");
    function draw() {
      panel.innerHTML = `<p style="margin-bottom:12px"><button class="btn btn-forest btn-sm" id="add">New feedback form</button></p><div id="editor"></div>` +
        table([{ h: "Form", f: (f) => `<strong>${E(f.title)}</strong><br><small>${f.scope === "event" ? E(f.event) : "Whole festival"}${f.anonymous ? " | anonymous" : ""}</small>` }, { h: "Questions", f: (f) => f.questions.length }, { h: "Open", f: (f) => (f.open ? "Yes" : "No") }, { h: "Responses", k: "responses" }, { h: "", f: (f, i) => `<button class="btn btn-outline btn-sm" data-e="${i}">Edit</button> <button class="btn btn-outline btn-sm" data-r="${i}">Results</button>` }], forms);
      $("add").onclick = () => edit(null);
      panel.querySelectorAll("[data-e]").forEach((b) => (b.onclick = () => edit(forms[b.dataset.e])));
      panel.querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => results(forms[b.dataset.r])));
    }
    function edit(f) {
      $("editor").innerHTML = `<div class="card form" style="margin-bottom:20px"><h3>${f ? "Edit form" : "New form"}</h3>
        <div class="field"><label for="ft">Title</label><input id="ft" value="${E(f ? f.title : "")}"></div>
        <div class="row"><div class="field"><label for="fs">Kind</label><select id="fs"><option value="common" ${f && f.scope === "common" ? "selected" : ""}>Common (whole festival)</option><option value="event" ${f && f.scope === "event" ? "selected" : ""}>For one event</option></select></div>
        <div class="field"><label for="fe">Event (for event forms)</label><select id="fe">${evs}</select></div></div>
        <div class="row"><div class="field"><label for="fa">Anonymous</label><select id="fa"><option>TRUE</option><option ${f && !f.anonymous ? "selected" : ""}>FALSE</option></select></div>
        <div class="field"><label for="fo">Open for answers</label><select id="fo"><option>TRUE</option><option ${f && !f.open ? "selected" : ""}>FALSE</option></select></div></div>
        <div class="field"><label for="fq">Questions, one per line: type | question | options</label><textarea id="fq" rows="7">${E(f ? toLines(f.questions) : "rating | How was the festival overall?\nchoice | What did you enjoy most? | Events; Food; Talks; Volunteers\ncheckbox | Which parts would you like more of? | Onstage; Offstage; Online\ntext | Any suggestions?")}</textarea><small>Types: rating (1 to 5), choice (pick one), checkbox (pick many), text. Separate options with a semicolon. Questions cannot change once someone has answered.</small></div>
        <div><button class="btn btn-forest" id="save">Save form</button> <button class="btn btn-outline" id="cancel">Close</button></div></div>`;
      if (f && f.event_id) $("fe").value = f.event_id;
      $("cancel").onclick = () => ($("editor").innerHTML = "");
      $("save").onclick = async () => {
        const questions = $("fq").value.split("\n").map((l) => l.trim()).filter(Boolean).map((l) => { const p = l.split("|").map((x) => x.trim()); return { type: p[0], text: p[1], options: (p[2] || "").split(";").map((x) => x.trim()).filter(Boolean) }; });
        try { forms = await A("a_fbSave", { form_id: f ? f.form_id : "", scope: $("fs").value, event_id: $("fe").value, title: $("ft").value, anonymous: $("fa").value, open: $("fo").value, questions }); ok("Saved."); draw(); } catch (e) { bad(e); }
      };
    }
    async function results(f) {
      try {
        const r = await A("a_fbResults", { form_id: f.form_id });
        $("editor").innerHTML = `<div class="card" style="margin-bottom:20px"><h3>${E(r.form.title)}: ${r.respondents} response(s)</h3>` + r.questions.map((q) => {
          let b = "";
          if (q.type === "rating") { const mx = Math.max(1, ...q.distribution); b = `<p>Average: <strong>${q.average ?? "-"}</strong> from ${q.count}</p>` + q.distribution.map((n, i) => `<div style="display:grid;grid-template-columns:24px 1fr 30px;gap:8px;align-items:center"><span>${i + 1}</span><div class="bar"><i style="width:${(n / mx) * 100}%"></i></div><span>${n}</span></div>`).join(""); }
          else if (q.type === "text") b = q.texts.length ? "<ul style='padding-left:18px'>" + q.texts.map((t) => `<li>${E(t.text)}${t.by ? " <small>(" + E(t.by) + ")</small>" : ""}</li>`).join("") + "</ul>" : "<p>No answers yet.</p>";
          else { const mx = Math.max(1, ...q.options.map((o) => o.count)); b = q.options.map((o) => `<div style="display:grid;grid-template-columns:160px 1fr 30px;gap:8px;align-items:center"><span>${E(o.option)}</span><div class="bar"><i style="width:${(o.count / mx) * 100}%"></i></div><span>${o.count}</span></div>`).join(""); }
          return `<div style="margin:16px 0"><strong>${E(q.text)}</strong>${b}</div>`;
        }).join("") + `<button class="btn btn-outline btn-sm" id="cl">Close</button></div>`;
        $("cl").onclick = () => ($("editor").innerHTML = "");
      } catch (e) { bad(e); }
    }
    draw();
  }

  /* ---------- tags and desk ---------- */
  async function tDesk() {
    let rows = await A("a_tags");
    function draw() {
      const c = (s) => rows.filter((r) => r.status === s).length;
      panel.innerHTML = `<p class="page-sub">Hand tags (ZDF26-1001 onwards) are printed with a QR. The desk links a tag to a participant. Switch the desk on in Settings (post_registration_enabled).</p>
        <p style="margin-bottom:12px"><a class="btn btn-forest btn-sm" href="desk.html" target="_blank">Open the registration desk</a> <a class="btn btn-outline btn-sm" href="tags-print.html" target="_blank">Print tags</a></p>
        <div class="row narrow"><div class="field"><label for="n">Create more tags</label><input id="n" type="number" min="1" max="500" value="100"></div><div><button class="btn btn-forest btn-sm" id="gen" style="margin-top:28px">Create</button></div></div>
        <p>${c("free")} free, ${c("linked")} linked, ${c("replaced")} replaced.</p>` +
        table([{ h: "Tag", k: "tag_id" }, { h: "Status", k: "status" }, { h: "Participant", f: (r) => E(r.name ? r.name + " (" + r.user_id + ")" : "") }, { h: "Replaced from", k: "relinked_from" }], rows);
      $("gen").onclick = async () => { try { rows = await A("a_tagsGenerate", { count: $("n").value }); ok("Tags created."); draw(); } catch (e) { bad(e); } };
    }
    draw();
  }

  /* ---------- audit ---------- */
  async function tAudit() {
    const rows = await A("a_audit");
    panel.innerHTML = '<p class="page-sub">The latest 200 changes made in the staff portal.</p>' + table([{ h: "Time", f: (r) => E(String(r.time).replace("T", " ")) }, { h: "Who", k: "actor" }, { h: "Action", k: "action" }, { h: "Target", k: "target" }, { h: "From", k: "old_value" }, { h: "To", k: "new_value" }], rows);
  }

  return {
    schedule: ["Schedule", tSchedule], announcements: ["Announcements", tAnn], contacts: ["Contacts", tContacts], invitations: ["HoD invitations", tInv],
    volunteers: ["Volunteers", tVol], attendance: ["Attendance", tAtt], marks: ["Mark sheets", tMarks], results: ["Results", tResults],
    certificates: ["Certificate lists", tCert], uploads: ["Uploads", tUploads], feedback: ["Feedback", tFeedback], desk: ["Tags and desk", tDesk], audit: ["Audit log", tAudit]
  };
};
