import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaTelegramPlane,
  FaGithub,
  FaEnvelope,
  FaLinkedin,
  FaUsers,
  FaCodeBranch,
} from "react-icons/fa";
import {
  Card,
  CardContent,
  Avatar,
  Chip,
  Divider,
  IconButton,
  Typography,
  CircularProgress,
} from "@mui/material";


const cardReveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const Team = () => {
  const [coreTeam, setCoreTeam] = useState([]);
  const [maintainers, setMaintainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let mounted = true;

    const run = async () => {
      await fetchTeamData(signal);
      if (!mounted) controller.abort();
    };
    run();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  const getMaintainerAvatarUrl = (githubUrl) => {
    if (!githubUrl) {
      return `https://ui-avatars.com/api/?name=Avatar&background=0D8ABC&color=fff&bold=true`;
    }
    const match = githubUrl.match(/github\.com\/([a-zA-Z0-9-]+)/);
    const username = match ? match[1] : null;
    return username
      ? `https://github.com/${username}.png`
      : `https://ui-avatars.com/api/?name=Avatar&background=0D8ABC&color=fff&bold=true`;
  };

  const fetchTeamData = async (signal) => {
    try {
      setLoading(true);

      const teamResponse = await fetch("/team.json", { signal });
      const teamData = await teamResponse.json();

      const enrichedTeam = teamData.map((member) => ({
        ...member,
        type: member.type || "team",
        description: member.description || member.role,
      }));

      const devicesUrl =
        "https://raw.githubusercontent.com/LumineDroid-Devices/official_devices/refs/heads/bellflower/devices.json";
      const response = await fetch(devicesUrl);
      const devicesData = await response.json();

      const maintainerMap = {};

      Object.keys(devicesData).forEach((brand) => {
        const devices = Array.isArray(devicesData[brand])
          ? devicesData[brand]
          : [];
        devices.forEach((device) => {
          if (!device.maintainer) return;
          const name = device.maintainer;
          const key = name.toLowerCase();
          if (!maintainerMap[key]) {
            maintainerMap[key] = {
              name,
              github: device.github || "",
              telegram: device.telegram || "",
              devices: [],
            };
          }
          maintainerMap[key].devices.push({
            name: device.name,
            codename: device.codename,
          });
        });
      });

      const maintainersList = Object.values(maintainerMap).map((m) => ({
        name: m.name,
        type: "maintainer",
        github: m.github,
        telegram: m.telegram,
        devices: m.devices,
        role:
          m.devices.length === 1
            ? `${m.devices[0].name} (${m.devices[0].codename})`
            : `${m.devices.map((d) => `${d.name} (${d.codename})`).join(", ")}`,
        image: getMaintainerAvatarUrl(m.github),
      }));

      const mergedTeam = enrichedTeam.map((core) => {
        const maintData = maintainerMap[core.name.toLowerCase()];
        return {
          ...core,
          image: core.image || getMaintainerAvatarUrl(core.github),
          devices: maintData?.devices || [],
          maintainerRole: maintData?.role || null,
          isCoreMaintainer: !!maintData,
        };
      });

      setCoreTeam(mergedTeam);
      setMaintainers(maintainersList);
    } catch (error) {
      if (signal?.aborted) return;
      console.error("Error fetching team data:", error);
      try {
        const teamResponse = await fetch("/team.json", { signal });
        const teamData = await teamResponse.json();
        const enrichedTeam = teamData.map((member) => ({
          ...member,
          type: member.type || "team",
          description: member.description || member.role,
          image: member.image || getMaintainerAvatarUrl(member.github),
        }));
        setCoreTeam(enrichedTeam);
      } catch (fallbackError) {
        console.error("Fallback error:", fallbackError);
      }
    } finally {
      setLoading(false);
    }
  };

  const MemberCard = ({ member, isMaintainer = false }) => {
    const githubUrl = member.github?.startsWith("http")
      ? member.github
      : member.github
        ? `https://github.com/${member.github}`
        : "";

    const telegramUrl = member.telegram?.startsWith("http")
      ? member.telegram
      : member.telegram
        ? `https://t.me/${member.telegram}`
        : "";

    const avatarUrl = member.image?.startsWith("http")
      ? member.image
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(
          member.name
        )}&background=0D8ABC&color=fff&bold=true`;

    const socials = [
      githubUrl && { href: githubUrl, label: "GitHub", icon: <FaGithub size={16} /> },
      telegramUrl && { href: telegramUrl, label: "Telegram", icon: <FaTelegramPlane size={16} /> },
      member.linkedin && { href: member.linkedin, label: "LinkedIn", icon: <FaLinkedin size={16} /> },
      member.email && { href: `mailto:${member.email}`, label: "Email", icon: <FaEnvelope size={16} /> },
    ].filter(Boolean);

    return (
      <motion.div variants={cardReveal} className="h-full">
        <Card
          className="group relative h-full overflow-hidden"
          sx={{
            "&:hover": {
              transform: "translateY(-6px)",
              boxShadow: "0 24px 56px rgba(226, 115, 150, 0.2)",
            },
          }}
        >
          {/* Decorative header band */}
          <div className="relative h-20 sm:h-24 w-full bg-pink-500/15 dark:bg-pink-500/15">
            <div className="absolute inset-0 bg-pink-500/10" />
            <div className="absolute inset-x-0 bottom-0 h-px bg-pink-400/40 dark:bg-pink-400/30" />
          </div>

          <CardContent className="relative flex flex-col items-center text-center -mt-10 sm:-mt-12 px-6 sm:px-7 pb-6 sm:pb-7">
            <div className="relative mb-4">
              <div className="absolute -inset-3 rounded-full bg-pink-500/20 blur-2xl" />
              <Avatar
                src={avatarUrl}
                alt={member.name}
                className="relative transition-transform duration-500 group-hover:scale-105"
                sx={{
                  width: { xs: 80, sm: 92 },
                  height: { xs: 80, sm: 92 },
                  fontSize: { xs: 32, sm: 36 },
                  border: "3px solid rgba(255,255,255,0.7)",
                  bgcolor: "primary.main",
                  color: "#fff",
                  boxShadow: "0 10px 28px rgba(226,115,150,0.3)",
                }}
              >
                {member.name?.charAt(0)}
              </Avatar>
            </div>

            <Typography variant="h6" component="h3" fontWeight={700} sx={{ letterSpacing: "-0.01em" }}>
              {member.name}
            </Typography>

            {member.type === "team" && member.role && (
              <Typography variant="body2" sx={{ color: "primary.main", fontWeight: 600, mt: 0.25 }}>
                {member.role}
              </Typography>
            )}

            {member.type === "maintainer" && member.role && (
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
                {member.role}
              </Typography>
            )}

            <span className="mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold bg-white/80 dark:bg-white/10 backdrop-blur-xl border border-white/60 dark:border-white/10 text-pink-600 dark:text-pink-300 shadow-sm">
              {isMaintainer ? (
                <FaCodeBranch size={11} className="text-pink-500" />
              ) : (
                <FaUsers size={11} className="text-pink-500" />
              )}
              {isMaintainer ? "Maintainer" : "Core Team"}
            </span>

            <Divider flexItem sx={{ my: 2.5, bgcolor: "divider" }} />

            <div className="flex gap-2">
              {socials.map((s) => (
                <IconButton
                  key={s.label}
                  component="a"
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  size="small"
                  aria-label={s.label}
                  sx={{
                    width: 34,
                    height: 34,
                    opacity: 0.8,
                    transition: "all 0.25s ease",
                    "&:hover": {
                      opacity: 1,
                      color: "#fff",
                      bgcolor: "primary.main",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-2 sm:pt-4 pb-4 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 px-8 py-6 rounded-3xl bg-white/80 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10">
          <CircularProgress size={48} thickness={4} color="primary" />
          <Typography color="text.secondary">Loading team members...</Typography>
        </div>
      </div>
    );
  }

  const SectionHeading = ({ children }) => (
    <div className="flex items-center gap-3 mb-8">
      <span className="h-5 w-1 rounded-full bg-pink-500" />
      <Typography variant="h5" component="h2" fontWeight={700} sx={{ letterSpacing: "-0.01em" }}>
        {children}
      </Typography>
    </div>
  );

  return (
    <div className="min-h-screen pt-2 sm:pt-4 pb-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {coreTeam.length > 0 && (
          <div className="mb-24">
            <SectionHeading>Core Team</SectionHeading>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ staggerChildren: 0.08 }}
            >
              {coreTeam.map((member, index) => (
                <MemberCard key={index} member={member} isMaintainer={false} />
              ))}
            </motion.div>
          </div>
        )}

        {coreTeam.length > 0 && maintainers.length > 0 && (
          <div className="h-px bg-pink-200/70 dark:bg-white/10 my-16"></div>
        )}

        {maintainers.length > 0 && (
          <div>
            <SectionHeading>
              Device Maintainers
              <Chip
                label={maintainers.length}
                size="small"
                variant="outlined"
                sx={{
                  ml: 2,
                  color: "primary.main",
                  borderColor: "rgba(226, 115, 150, 0.35)",
                  fontWeight: 600,
                }}
              />
            </SectionHeading>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ staggerChildren: 0.08 }}
            >
              {maintainers.map((member, index) => (
                <MemberCard key={index} member={member} isMaintainer />
              ))}
            </motion.div>
          </div>
        )}

        {coreTeam.length === 0 && maintainers.length === 0 && (
          <div className="text-center py-20">
            <div className="inline-block p-6 rounded-3xl bg-white/80 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10">
              <Typography color="text.secondary">No team members found</Typography>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Team;
