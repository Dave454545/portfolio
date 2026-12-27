export type TrackId = "cloud" | "soc" | "reseaux";
export type CaseId = "laas" | "moncv" | "soc" | "devsecops" | "labs";
type Node = [name: string, detail: string];

export const tracks: Record<TrackId, { label: string; pitch: string; skills: string[]; cv: string; order: CaseId[] }> = {
  cloud: {
    label: "Cloud & DevOps",
    pitch:
      "Je déploie et supervise des clusters Kubernetes, j'automatise en Bash et en Python, et j'administre mon propre serveur en production.",
    skills: ["Kubernetes", "Helm", "Docker", "OpenStack", "Terraform", "Ansible", "GitLab CI", "GitHub Actions", "Prometheus", "Grafana", "AWS", "Google Cloud", "Linux"],
    cv: "/CV_David_Coulibaly.pdf",
    order: ["laas", "moncv", "devsecops", "soc", "labs"],
  },
  soc: {
    label: "SOC & Cybersécurité",
    pitch:
      "J'ai participé à la mise en place d'un SOC sur plus de 50 postes et serveurs, ajusté des règles de détection et pris part au triage des alertes.",
    skills: ["Wazuh", "ELK Stack", "Suricata", "TheHive", "MITRE ATT&CK", "Wireshark", "OWASP ZAP", "Trivy", "DefectDojo", "Keycloak", "Durcissement Linux", "Active Directory"],
    cv: "/CV_David_Coulibaly_SOC.pdf",
    order: ["soc", "devsecops", "moncv", "labs", "laas"],
  },
  reseaux: {
    label: "Réseaux & Systèmes",
    pitch:
      "Certifié CCNA, j'ai pratiqué les VPN, les pare-feu, la virtualisation et l'automatisation à l'école, puis le réseau Kubernetes en stage.",
    skills: ["Cisco", "TCP/IP", "VLAN", "OSPF", "BGP", "VPN IPsec", "pfSense", "Ansible", "Puppet", "VMware ESXi", "Proxmox VE", "Active Directory", "Linux"],
    cv: "/CV_David_Coulibaly_Reseaux.pdf",
    order: ["labs", "laas", "moncv", "soc", "devsecops"],
  },
};

export type Case = {
  title: string;
  context: string;
  problem: string;
  work: string[];
  result: string;
  flow?: { columns: Node[][]; note: string };
  bars?: { label: string; seconds: number }[];
  links?: { label: string; href: string }[];
};

const OLD = "https://davidcoulibaly.kreativacademy.com/uploads/";

export const cases: Record<CaseId, Case> = {
  laas: {
    title: "Des clusters Kubernetes qui saturaient sans le montrer",
    context: "LAAS-CNRS, Toulouse. Stage de fin d'études, 2026",
    problem:
      "Prometheus ne remontait la consommation d'un nouveau pod qu'après une trentaine de secondes. Les clusters paraissaient libres, on y ajoutait des services, et les pods restaient bloqués.",
    work: [
      "Déploiement de 5 clusters MicroK8s sur les serveurs physiques de Grid'5000, avec Open Source MANO.",
      "Correction du calcul : tant que la mesure manque, on utilise les ressources déclarées par le service.",
      "Audit des charts Helm : sondes, limites CPU, cache d'images et accès réseau avec MetalLB.",
      "Module Python qui choisit le cluster et peut déplacer un service d'un cluster à l'autre.",
    ],
    result: "Un service se déploie 14 fois plus vite, et les clusters ne saturent plus en silence.",
    flow: {
      columns: [
        [["Open Source MANO", "orchestrateur"]],
        [["5 clusters Kubernetes", "Helm, MetalLB"]],
        [["Prometheus", "CPU, mémoire, énergie"]],
        [["Module Python", "choix du cluster"]],
      ],
      note: "Le module renvoie sa décision à l'orchestrateur, et la boucle recommence.",
    },
    bars: [
      { label: "Avant", seconds: 199 },
      { label: "Après", seconds: 14 },
    ],
    links: [{ label: "Scripts d'installation OSM, par Alexandre Sabbadin (GitHub)", href: "https://github.com/Dave454545/osm-install-scripts" }],
  },
  moncv: {
    title: "Une application que j'ai créée, hébergée et sécurisée",
    context: "MonCV. Projet personnel, en ligne",
    problem:
      "MonCV adapte un CV à une offre d'emploi. Le site compile des documents envoyés par des inconnus : il fallait empêcher un fichier piégé d'atteindre le serveur.",
    work: [
      "Compilation dans un conteneur isolé : sans réseau, sans droits administrateur, en lecture seule.",
      "Serveur Ubuntu configuré par script : SSH par clé, deux pare-feu, fail2ban, mises à jour automatiques.",
      "GitHub Actions : tests, recherche de secrets et scan Trivy des images Docker.",
      "Sauvegardes chiffrées chaque jour, hors du serveur.",
    ],
    result: "Un service en ligne que j'administre moi-même, du code au serveur.",
    flow: {
      columns: [
        [["Internet", "HTTPS"]],
        [["Pare-feu", "hébergeur et serveur"]],
        [["Application", "Next.js, Docker"]],
        [
          ["PostgreSQL", "données"],
          ["Compilateur isolé", "aucun accès réseau"],
        ],
      ],
      note: "Le compilateur ne peut ni sortir sur Internet, ni modifier le serveur.",
    },
    links: [{ label: "Voir MonCV", href: "https://moncv.kreativacademy.com" }],
  },
  soc: {
    title: "Du journal brut à l'incident traité",
    context: "ISMACORP, Bamako. Stage, 2024, puis projet de laboratoire SOC",
    problem:
      "Des dizaines de machines produisent des journaux que personne ne lit. Il faut les rassembler, repérer ce qui compte et éviter de noyer l'analyste sous les fausses alertes.",
    work: [
      "En stage : participation à la mise en place de Wazuh et Suricata sur plus de 50 postes et serveurs.",
      "Règles ajustées pour réduire les faux positifs, puis triage, qualification et escalade des alertes.",
      "En laboratoire : chaîne complète avec ELK et TheHive, et playbooks de réponse.",
      "Scénarios d'attaque reliés à MITRE ATT&CK pour vérifier les détections.",
    ],
    result: "Une vue complète du travail d'un SOC, de la collecte à la clôture de l'incident.",
    flow: {
      columns: [
        [["Postes et serveurs", "journaux, trafic"]],
        [
          ["Wazuh", "agents"],
          ["Suricata", "réseau"],
        ],
        [["ELK Stack", "corrélation"]],
        [["TheHive", "incident, playbook"]],
      ],
      note: "Chaîne du laboratoire. Le stage portait sur Wazuh et Suricata.",
    },
    links: [{ label: "Rapport Wazuh et MITRE ATT&CK (PDF)", href: `${OLD}Rapport%20mini%20projet%20wazuh%20mitter%20%26%20Attack%20SOC.pdf` }],
  },
  devsecops: {
    title: "Toutes les vulnérabilités au même endroit",
    context: "Projet DevSecOps",
    problem: "Chaque outil de sécurité produit son propre rapport. Sans vue commune, on ne sait pas quoi corriger en premier.",
    work: [
      "Scanners lancés par GitLab CI : OWASP ZAP, Trivy, OpenVAS et Nmap.",
      "Résultats rassemblés dans DefectDojo.",
      "Accès centralisé et géré par rôles avec Keycloak.",
    ],
    result: "Un seul tableau de bord pour suivre les failles, avec les bons droits pour chacun.",
    flow: {
      columns: [
        [["GitLab CI", "Docker"]],
        [["Scanners", "ZAP, Trivy, OpenVAS, Nmap"]],
        [["DefectDojo", "suivi des failles"]],
        [["Équipe", "accès par rôle"]],
      ],
      note: "Keycloak contrôle qui peut ouvrir DefectDojo, et avec quels droits.",
    },
  },
  labs: {
    title: "Réseaux et systèmes, configurés à la main",
    context: "ENSA Khouribga. Travaux pratiques, souvent en binôme",
    problem: "Comprendre un réseau, c'est l'avoir monté et cassé soi-même. Voici les travaux dont le rapport est consultable.",
    work: [
      "Ansible : configuration de trois routeurs sur GNS3.",
      "VPN IPsec : tunnel site à site entre routeurs Cisco.",
      "pfSense : installation, pare-feu et traduction d'adresses.",
      "Active Directory : domaine Windows Server 2019 et client Linux avec Kerberos.",
      "VMware ESXi et Hyper-V : installation des hyperviseurs.",
    ],
    result: "Des bases pratiques que je sais expliquer et refaire.",
    links: [
      { label: "Ansible", href: `${OLD}Rapport%20Ansible%20pour%20L%27automasition%20des%20reseaux%20.pdf` },
      { label: "VPN IPsec", href: `${OLD}Rapport%20ipsec%20avec%20packet%20tracer.pdf` },
      { label: "pfSense", href: `${OLD}Rapport%20mise%20en%20oeuvre%20d%27un%20pare%20feu%20PFsense.pdf` },
      { label: "Active Directory", href: `${OLD}Rapport%20Kerberos%20avec%20Active%20directory%20windows%20serever.pdf` },
      { label: "VMware ESXi", href: `${OLD}Rapport%20Virtualisation%20Introduction%20VMware%20Esxi%20hyperviseur%20de%20Type%201.pdf` },
    ],
  },
};

export const path = [
  { when: "Fév. à août 2026", what: "Stagiaire ingénieur Cloud & Kubernetes", where: "LAAS-CNRS, Toulouse" },
  { when: "Juil. à sept. 2025", what: "Stagiaire ingénieur Full-Stack & Sécurité applicative", where: "INNOV CENTER, Casablanca" },
  { when: "Août à sept. 2024", what: "Stagiaire analyste cybersécurité, SOC", where: "ISMACORP, Bamako" },
  { when: "2021 à 2026", what: "Diplôme d'ingénieur d'État, Réseaux Intelligents et Cybersécurité", where: "ENSA Khouribga" },
];
