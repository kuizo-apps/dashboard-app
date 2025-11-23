function extractPathnameSegments(path) {
  const splitUrl = path.split("/");

  const resource = splitUrl[1] || null;
  const segment2 = splitUrl[2] || null;
  const segment3 = splitUrl[3] || null;

  let verb = null;
  let id = null;

  // Daftar kata kunci yang dianggap sebagai "Verb" (Bukan ID)
  const knownVerbs = ["create", "edit", "add", "detail", "login", "register"];

  if (segment2) {
    // Kasus 1: Ada 3 segmen (misal: /questions/edit/123)
    // Maka segment 2 pasti verb, segment 3 pasti id
    if (segment3) {
      verb = segment2;
      id = segment3;
    }
    // Kasus 2: Cuma 2 segmen (misal: /rooms/16 ATAU /questions/create)
    else {
      // Cek apakah segment 2 adalah kata kerja yang dikenal?
      if (knownVerbs.includes(segment2)) {
        verb = segment2; // Contoh: /questions/create -> verb="create"
      } else {
        id = segment2; // Contoh: /rooms/16 -> id="16"
      }
    }
  }

  return { resource, verb, id };
}

function constructRouteFromSegments(pathSegments) {
  let pathname = "";

  if (pathSegments.resource) {
    pathname = pathname.concat(`/${pathSegments.resource}`);
  }

  // Jika ada verb, tambahkan verb dulu (misal: /questions/create)
  if (pathSegments.verb) {
    pathname = pathname.concat(`/${pathSegments.verb}`);
  }

  // Jika ada id, ganti dengan placeholder /:id
  if (pathSegments.id) {
    pathname = pathname.concat("/:id");
  }

  return pathname || "/";
}

export function getActivePathname() {
  return location.hash.replace("#", "") || "/";
}

export function getActiveRoute() {
  const pathname = getActivePathname();
  const urlSegments = extractPathnameSegments(pathname);
  return constructRouteFromSegments(urlSegments);
}

// Helper functions lain (opsional, tapi baiknya ada utk konsistensi)
export function parseActivePathname() {
  const pathname = getActivePathname();
  return extractPathnameSegments(pathname);
}
