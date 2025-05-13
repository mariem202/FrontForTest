export class Puuser {
  iduser: number;
  cname?: string | null;
  cpwd?: string | null;
  dpwdmod?: string | null;
  crealname?: string | null;
  cemail?: string | null;
  nlevauth?: number | null;
  nlevview?: number | null;
  cpwd1?: string | null;
  dinizio?: string | null;
  dfine?: string | null;
  blimitedprdaccess?: number | null;
  busercl?: number | null;
  blossadj?: number | null;
  bexpert?: number | null;
  idparty?: number | null;
  bsalesnetwuser?: number | null;
  cidentificationnum?: string | null;
  nlevauth2?: number | null;
  etype?: number | null;
  dlastlogin?: string | null;
  ntotloginko?: number | null;
  nlastloginko?: number | null;
  bforcechgpwd?: number | null;
  npointernextpswd?: number | null;
  idcatlevauth?: number | null;
  nlevauthoper?: number | null;
  nuwlimit?: number | null;
  idlanguage?: number | null;
  etypecl?: number | null;
  ecategory?: number | null;
  iduserfather?: number | null;
  bmailnotification?: number | null;
  cphonenumber?: number | null;
  bmigrated?: number | null;

  constructor(
    iduser: number,
    cname?: string | null,
    cpwd?: string | null,
    dpwdmod?: string | null,
    crealname?: string | null,
    cemail?: string | null,
    nlevauth?: number | null,
    nlevview?: number | null,
    cpwd1?: string | null,
    dinizio?: string | null,
    dfine?: string | null,
    blimitedprdaccess?: number | null,
    busercl?: number | null,
    blossadj?: number | null,
    bexpert?: number | null,
    idparty?: number | null,
    bsalesnetwuser?: number | null,
    cidentificationnum?: string | null,
    nlevauth2?: number | null,
    etype?: number | null,
    dlastlogin?: string | null,
    ntotloginko?: number | null,
    nlastloginko?: number | null,
    bforcechgpwd?: number | null,
    npointernextpswd?: number | null,
    idcatlevauth?: number | null,
    nlevauthoper?: number | null,
    nuwlimit?: number | null,
    idlanguage?: number | null,
    etypecl?: number | null,
    ecategory?: number | null,
    iduserfather?: number | null,
    bmailnotification?: number | null,
    cphonenumber?: number | null,
    bmigrated?: number | null
  ) {
    this.iduser = iduser;
    this.cname = cname;
    this.cpwd = cpwd;
    this.dpwdmod = dpwdmod;
    this.crealname = crealname;
    this.cemail = cemail;
    this.nlevauth = nlevauth;
    this.nlevview = nlevview;
    this.cpwd1 = cpwd1;
    this.dinizio = dinizio;
    this.dfine = dfine;
    this.blimitedprdaccess = blimitedprdaccess;
    this.busercl = busercl;
    this.blossadj = blossadj;
    this.bexpert = bexpert;
    this.idparty = idparty;
    this.bsalesnetwuser = bsalesnetwuser;
    this.cidentificationnum = cidentificationnum;
    this.nlevauth2 = nlevauth2;
    this.etype = etype;
    this.dlastlogin = dlastlogin;
    this.ntotloginko = ntotloginko;
    this.nlastloginko = nlastloginko;
    this.bforcechgpwd = bforcechgpwd;
    this.npointernextpswd = npointernextpswd;
    this.idcatlevauth = idcatlevauth;
    this.nlevauthoper = nlevauthoper;
    this.nuwlimit = nuwlimit;
    this.idlanguage = idlanguage;
    this.etypecl = etypecl;
    this.ecategory = ecategory;
    this.iduserfather = iduserfather;
    this.bmailnotification = bmailnotification;
    this.cphonenumber = cphonenumber;
    this.bmigrated = bmigrated;
  }
}
