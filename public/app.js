const $ = (s) => document.querySelector(s),
  main = $("main");
const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const money = (n) => n.toLocaleString("vi-VN") + " đ";
const labels = {
  admin: "Quản trị",
  business: "Doanh nghiệp",
  worker: "Cộng tác viên",
  held: "Đang giữ suất",
  pending: "Chờ duyệt",
  approved: "Đã duyệt",
  rejected: "Từ chối",
  requested: "Chờ xác nhận",
  credited: "Cộng thưởng",
  paid: "Đã chi thử",
  denied: "Đã hoàn",
};
const btn = (op, title, id = 0) =>
  `<button type="button" data-op="${op}" data-id="${id}">${title}</button>`;
const field = (name, title, type = "text", attrs = "") =>
  `<label>${title}<input required name="${name}" type="${type}" ${attrs}></label>`;
const form = (op, content, title, id = 0) =>
  `<form data-op="${op}" data-id="${id}">${content}<button>${title}</button></form>`;
let tab = 0,
  d;
async function api(op, data = {}) {
  const r = await fetch("/api/" + op, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const v = await r.json();
  if (!r.ok) throw Error(v.error);
  return v;
}
function auth(first, reg = first) {
  $("#user").textContent = "Bản cục bộ";
  main.innerHTML = `<div class="auth"><article><h2>${first ? "Thiết lập quản trị viên" : reg ? "Tạo tài khoản" : "Đăng nhập"}</h2><small>${first ? "Tài khoản đầu tiên có toàn quyền quản lý." : "Quản lý khảo sát và phản hồi nội bộ."}</small>${form(reg ? "register" : "login", field("name", "Tên đăng nhập", "text", 'minlength="3" maxlength="40" placeholder="Ví dụ admin01"') + field("password", "Mật khẩu từ 10 ký tự", "password", 'minlength="10" maxlength="128"') + (reg && !first ? '<label>Vai trò<select name="role"><option value="business">Doanh nghiệp</option><option value="worker">Cộng tác viên</option></select></label>' : ""), reg ? "Tạo tài khoản" : "Đăng nhập")}</article>${first ? "" : btn(reg ? "signin" : "signup", reg ? "Quay lại đăng nhập" : "Đăng ký tài khoản")}</div>`;
}
function render() {
  const { u, jobs, ledger, places, users, logs, balance, limits, sessions } = d;
  const admin = u.role === "admin",
    biz = u.role === "business",
    worker = u.role === "worker";
  $("#user").innerHTML =
    esc(u.name) + " · " + labels[u.role] + " " + btn("logout", "Đăng xuất");
  const views = {},
    answers = jobs.flatMap((j) => j.answers),
    pending = answers.filter((a) => a.state === "pending").length;
  const total = jobs.reduce((s, j) => s + j.pay * j.done, 0);
  const sessionRows = sessions.length
    ? sessions
        .map(
          (s) =>
            `<p><b>${s.current ? "Thiết bị hiện tại" : "Thiết bị khác"}</b> · ${new Date(s.created).toLocaleString("vi-VN")} · hết hạn ${new Date(s.until).toLocaleString("vi-VN")}<br><small>${esc(s.agent || "Trình duyệt")}</small> <button type="button" data-op="session" data-session="${esc(s.id)}">${s.current ? "Thu hồi phiên này" : "Thu hồi"}</button></p>`,
        )
        .join("")
    : "<p>Không có phiên đăng nhập đang hoạt động.</p>";
  const stat = (n, title) => `<div><b>${n}</b>${title}</div>`;
  const hero = `<section><h1>${admin ? "Trung tâm quản trị" : biz ? "Khảo sát của bạn" : "Sàn nhiệm vụ"}</h1><div class="row">${stat(jobs.filter((j) => j.left).length, "Chiến dịch còn suất")}${biz ? stat(answers.length, "Phản hồi đã duyệt") : stat(pending, "Chờ duyệt")}${stat(money(worker ? balance : total), worker ? "Số dư thử" : "Thưởng đã ghi nhận")}</div>${jobs.length ? "" : '<p class="empty-hint">Chưa có chiến dịch. Số liệu sẽ cập nhật khi có hoạt động thật.</p>'}</section>`;
  const adminOverview = admin
    ? `<section><h2>Tổng quan hệ thống</h2><div class="row">${stat(users.length, "Tài khoản")}${stat(users.filter((x) => x.role === "business").length, "Doanh nghiệp")}${stat(users.filter((x) => x.role === "worker").length, "Cộng tác viên")}${stat(ledger.filter((x) => x.state === "requested").length, "Yêu cầu rút thử đang chờ")}</div>${users.filter((x) => x.role === "business").length ? "" : `<p class="empty-hint">Chưa có tài khoản doanh nghiệp nên chưa có chiến dịch. Tạo tài khoản doanh nghiệp để bắt đầu.</p>${btn("signup", "Tạo tài khoản doanh nghiệp")}`}</section>`
    : "";
  views["Chiến dịch"] =
    `<article><div class="row"><label>Tìm chiến dịch<input id="campaign-search" type="search" placeholder="Nhập tên chiến dịch"></label><label>Loại<select id="campaign-kind"><option value="all">Tất cả</option><option value="survey">Khảo sát</option><option value="web">Trải nghiệm website</option></select></label></div><small id="campaign-count">${jobs.length} chiến dịch</small><p id="campaign-empty" hidden>Không có chiến dịch phù hợp.</p></article>` +
    (biz
      ? `<details open><summary>Tạo chiến dịch</summary>${form("create", '<label>Loại khảo sát<select name="kind"><option value="survey">Khảo sát nội bộ</option><option value="web">Trải nghiệm website</option></select></label>' + field("title", "Câu hỏi", "text", 'maxlength="300"') + '<div class="row">' + field("qty", "Số lượt", "number", 'min="1" max="1000" value="1"') + field("pay", "Thưởng mỗi lượt (đ)", "number", 'min="0" max="10000000" value="10000"') + "</div>", "Đăng chiến dịch")}</details>`
      : "") +
    (jobs
      .map((j) => {
        let actions =
          worker && !j.answers.length && j.left
            ? btn("claim", "Nhận việc · 15 phút", j.id)
            : "";
        for (const a of j.answers) {
          actions += `<aside><b>${labels[a.state]}</b> ${a.stars ? a.stars + " ★" : ""} ${a.state === "held" ? "đến " + new Date(a.expires).toLocaleTimeString("vi-VN") : ""}<div>${esc(a.body)}</div>${esc(a.note)}</aside>`;
          if (worker && a.state === "held")
            actions += form(
              "submit",
              (j.kind === "web"
                ? field("stars", "Số sao", "number", 'min="1" max="5"') + '<label><input style="width:auto;display:inline" type="checkbox" name="consent"> Tôi đồng ý cho đăng công khai nội dung và số sao (tùy chọn)</label>'
                : "") +
                '<textarea required name="body" maxlength="2000" placeholder="Góp ý riêng cho doanh nghiệp"></textarea>',
              "Gửi phản hồi",
              j.id,
            );
          if (worker && a.state === "held")
            actions += btn("release", "Trả suất", j.id);
          if (admin && a.state === "pending")
            actions +=
              btn("approve", "Duyệt phản hồi", a.id) +
              " " +
              btn("reject", "Từ chối", a.id);
        }
        if (!worker && j.kind === "web" && j.done)
          actions += btn("widget", "Xuất widget HTML", j.id) + " ";
        if (!worker && j.done) actions += btn("ai", "Tóm tắt với Ollama", j.id);
        const controls = biz
          ? `<button type="button" data-op="campaign" data-id="${j.id}" data-action="${j.status === "paused" ? "active" : "paused"}">${j.status === "paused" ? "Mở lại chiến dịch" : "Tạm dừng chiến dịch"}</button>` +
            (j.status !== "paused"
              ? ""
              : j.activity
                ? "<p>Không thể sửa vì đã có người tham gia.</p>"
                : form(
                    "campaign-edit",
                    field("title", "Câu hỏi", "text", 'maxlength="300" value="' + esc(j.title) + '"') +
                      '<div class="row">' +
                      field("qty", "Số lượt", "number", 'min="1" max="1000" value="' + j.qty + '"') +
                      field("pay", "Thưởng mỗi lượt (đ)", "number", 'min="0" max="10000000" value="' + j.pay + '"') +
                      "</div>",
                    "Lưu thay đổi",
                    j.id,
                  ))
          : "";
        const stateLabel = j.status === "paused" ? "Đang tạm dừng" : j.left === 0 ? "Đã đủ lượt" : "Đang mở";
        return `<article data-job-card data-title="${esc(j.title.toLowerCase())}" data-kind="${j.kind}"><small>#${j.id} · ${j.kind === "web" ? "Website" : "Khảo sát"} · ${money(j.pay)}/lượt · ${stateLabel}</small><h3>${esc(j.title)}</h3><progress max="${j.qty}" value="${j.done}"></progress><p>${j.done}/${j.qty} đã duyệt · Còn ${j.left} suất</p>${controls}${actions}</article>`;
      })
      .join("") ||
    `<article><h3>${biz ? "Chưa có chiến dịch" : worker ? "Chưa có nhiệm vụ" : "Chưa có chiến dịch trong hệ thống"}</h3><p>${biz ? "Tạo chiến dịch đầu tiên để bắt đầu nhận phản hồi." : worker ? "Khi doanh nghiệp đăng chiến dịch, nhiệm vụ sẽ xuất hiện tại đây." : "Doanh nghiệp có thể tạo chiến dịch từ tài khoản của họ."}</p></article>`);
  if (!worker)
    views["Google Maps"] =
      (biz
        ? `<article><h3>Gói ${u.plan} · ${places.length}/${limits[u.plan]} địa điểm</h3>QR dành cho khách thật, không kèm thưởng.${form("place", field("title", "Tên địa điểm") + field("url", "Liên kết Google Maps", "url"), "Tạo mã QR")}</article>`
        : "") +
      (places.length
        ? places
        .map(
          (p) =>
            `<article><h3>${esc(p.title)}</h3><img alt="QR" src="${p.qr}"><p>${esc(p.url)}</p>${biz ? btn("remove", "Xóa địa điểm", p.id) : ""}</article>`,
        )
        .join("")
        : `<article><h3>Chưa có địa điểm Google Maps</h3><p>${biz ? "Thêm địa điểm để tạo QR dành cho khách thật." : "Doanh nghiệp chưa thêm địa điểm nào."}</p></article>`);
  if (!biz)
    views["Ví thử nghiệm"] =
      (worker
        ? "<article>" +
          form(
            "withdraw",
            field("amount", "Số tiền mô phỏng", "number", 'min="1"'),
            "Yêu cầu rút thử",
          ) +
          "</article>"
        : "") +
      (ledger
        .map(
          (l) =>
            `<article><b>${esc(l.name)} · ${money(l.amount)}</b> · ${labels[l.state]}<p>${l.ref}</p>${admin && l.state === "requested" ? btn("pay", "Xác nhận chi thử", l.id) + " " + btn("deny", "Hoàn lại", l.id) : ""}</article>`,
        )
        .join("") ||
      "<article><h3>Chưa có giao dịch ví thử</h3><p>Giao dịch chỉ xuất hiện sau khi có hoạt động thật trong hệ thống.</p></article>");
  views["Hồ sơ"] =
    "<article><h3>Đổi mật khẩu</h3><p>Sau khi đổi, tất cả phiên đăng nhập sẽ bị thu hồi.</p>" +
    form(
      "password",
      field("currentPassword", "Mật khẩu hiện tại", "password", 'maxlength="128"') +
        field("newPassword", "Mật khẩu mới (ít nhất 10 ký tự)", "password", 'minlength="10" maxlength="128"'),
      "Đổi mật khẩu",
    ) +
    btn("logout-all", "Đăng xuất khỏi tất cả thiết bị") +
    `<h3>Phiên đăng nhập</h3>${sessionRows}` +
    "</article>";
  if (admin) {
    views["Tài khoản"] = users
      .map(
        (x) =>
          `<article>#${x.id} · ${esc(x.name)} · ${labels[x.role]} · ${x.role === "admin" ? "Quản trị" : x.locked ? "Đang khóa" : "Đang hoạt động"}${x.role === "admin" ? "" : ` <button type="button" data-op="account" data-id="${x.id}" data-locked="${x.locked ? 0 : 1}">${x.locked ? "Mở khóa" : "Khóa tài khoản"}</button>`}${
            x.role === "business"
              ? form(
                  "plan",
                  '<select name="plan">' +
                    Object.keys(limits)
                      .map(
                        (k) =>
                          "<option " +
                          (k === x.plan ? "selected" : "") +
                          ">" +
                          k +
                          "</option>",
                      )
                      .join("") +
                    "</select>",
                  "Đổi gói",
                  x.id,
                )
              : ""
          }</article>`,
      )
      .join("");
    views["Nhật ký"] =
      "<article>" +
      btn("backup", "Sao lưu SQLite") +
      logs
        .map((l) => `<hr>${l.stamp} UTC · ${esc(l.actor)} · ${esc(l.event)}`)
        .join("") +
      "</article>";
  }
  main.innerHTML =
    hero +
    adminOverview +
    "<nav>" +
    Object.keys(views)
      .map((k, i) => btn("tab", k, i))
      .join("") +
    btn("refresh", "Làm mới") +
    btn("export", "Xuất JSON") +
    "</nav>" +
    Object.values(views)[tab];
  $("nav").children[tab].className = "on";
}
async function load() {
  const { first, u } = await api("me");
  if (!u) {
    d = null;
    tab = 0;
    return auth(first);
  }
  d = await api("list");
  render();
}
function notice(m) {
  $("#msg").textContent = m;
  window.scrollTo(0, 0);
}
async function act(el) {
  const { op, id } = el.dataset;
  $("#msg").textContent = "";
  if (op === "signup" || op === "signin") return auth(false, op === "signup");
  if (op === "tab") {
    tab = Number(id);
    return render();
  }
  if (op === "widget") {
    if (
      !confirm(
        "Chỉ công bố phản hồi đã được người viết đồng ý chia sẻ. Xuất tệp để xem trước?",
      )
    )
      return;
    const job = d.jobs.find((j) => j.id === Number(id));
    const html =
      '<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{font:16px/1.6 system-ui;color:#202451;overflow-wrap:anywhere}article{padding:18px;border:1px solid #ddd;border-radius:14px;margin:10px}</style><h2>' +
      esc(job.title) +
      "</h2><p>Phản hồi khảo sát trải nghiệm có thưởng · Chưa xác minh mua hàng</p>" +
      job.answers
        .filter((a) => a.state === "approved" && a.consent)
        .map(
          (a) =>
            "<article><b>" +
            a.stars +
            " / 5 ★</b><p>" +
            esc(a.body) +
            "</p></article>",
        )
        .join("") +
      "</html>";
    const link = document.createElement("a");
    link.download = "survey-" + id + ".html";
    link.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 2000);
    return;
  }
  if (op === "export") {
    const a = document.createElement("a");
    a.download = "ReviewHub-report.json";
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(d, null, 2)], { type: "application/json" }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return;
  }
  const body =
    el.tagName === "FORM"
      ? Object.fromEntries(new FormData(el))
      : op === "account"
        ? { locked: el.dataset.locked === "1" }
        : op === "session"
          ? { sessionId: el.dataset.session }
          : op === "campaign"
            ? { action: el.dataset.action }
        : {};
  if (op === "reject" && !(body.note = prompt("Lý do từ chối"))) return;
  if (op === "remove" && !confirm("Xóa địa điểm này?")) return;
  if (op === "account" && !confirm(body.locked ? "Khóa tài khoản này và thu hồi phiên đang đăng nhập?" : "Mở khóa tài khoản này?")) return;
  if (op === "logout-all" && !confirm("Đăng xuất khỏi tất cả thiết bị?")) return;
  if (op === "session" && !confirm("Thu hồi phiên đăng nhập này?")) return;
  if (op === "release" && !confirm("Trả suất này cho marketplace? Nội dung chưa gửi sẽ bị xóa.")) return;
  const button = el.querySelector("button") || el;
  button.disabled = true;
  try {
    const result = op === "refresh" ? {} : await api(op, { ...body, id });
    if (result.message) {
      if (op === "password" || op === "logout-all" || op === "session") await load();
      notice(result.message);
      return;
    }
    await load();
  } catch (e) {
    notice(e.message);
  } finally {
    button.disabled = false;
  }
}
document.onsubmit = (e) => {
  e.preventDefault();
  act(e.target);
};
document.oninput = document.onchange = (e) => {
  if (!e.target.matches("#campaign-search, #campaign-kind")) return;
  const q = $("#campaign-search").value.trim().toLocaleLowerCase("vi"),
    kind = $("#campaign-kind").value;
  let shown = 0;
  document.querySelectorAll("[data-job-card]").forEach((card) => {
    const visible = card.dataset.title.includes(q) && (kind === "all" || card.dataset.kind === kind);
    card.hidden = !visible;
    if (visible) shown++;
  });
  $("#campaign-count").textContent = shown + " chiến dịch";
  $("#campaign-empty").hidden = shown > 0;
};
document.onclick = (e) => {
  if (e.target.matches("button[data-op]")) act(e.target);
};
load().catch((e) => notice(e.message));
