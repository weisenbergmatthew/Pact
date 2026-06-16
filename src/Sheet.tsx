import { AnimatePresence, motion } from "framer-motion";

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(3px)", zIndex: 40 }}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.4 }}
            onDragEnd={(_, info) => { if (info.offset.y > 120) onClose(); }}
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 41,
              background: "#15181400",
              backgroundColor: "#161a17",
              borderTopLeftRadius: 28,
              borderTopRightRadius: 28,
              border: "1px solid var(--line-2)",
              borderBottom: "none",
              padding: "12px 22px calc(28px + env(safe-area-inset-bottom))",
              maxHeight: "86%",
              overflowY: "auto",
              boxShadow: "0 -20px 60px -20px rgba(0,0,0,0.8)",
            }}
          >
            <div style={{ width: 38, height: 4, borderRadius: 3, background: "var(--line-3)", margin: "0 auto 18px" }} />
            <div style={{ fontWeight: 800, fontSize: 21, letterSpacing: "-0.03em", marginBottom: 18 }}>{title}</div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
