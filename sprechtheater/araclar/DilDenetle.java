import java.nio.file.*; import java.util.*; import java.util.stream.*;
import org.languagetool.*; import org.languagetool.rules.*;
/** Almanca cümleleri LanguageTool ile denetler. Girdi: her satırda "yer<TAB>cümle". Temiz çıkan cümleler önbelleğe yazılır. */
public class DilDenetle {
    public static void main(String[] a) throws Exception {
        Set<String> skip = new HashSet<>(Files.readAllLines(Path.of(a[1])));
        Path cache = Path.of(a[2]); Set<String> ok = new HashSet<>(Files.exists(cache) ? Files.readAllLines(cache) : List.of());
        List<String> all = Files.readAllLines(Path.of(a[0])), todo = all.stream().filter(l -> !ok.contains(l.split("\t", 2)[1])).toList();
        int n = Math.max(1, Math.min(4, Runtime.getRuntime().availableProcessors())); List<String> out = Collections.synchronizedList(new ArrayList<>()), good = Collections.synchronizedList(new ArrayList<>());
        List<Thread> ts = new ArrayList<>();
        for (int k = 0; k < n; k++) { final int me = k; Thread t = new Thread(() -> { try {
            JLanguageTool lt = new JLanguageTool(Languages.getLanguageForShortCode("de-DE"));
            for (Rule r : lt.getAllActiveRules()) if (r.getCategory().getId().toString().matches("TYPOGRAPHY|STYLE|COLLOQUIALISMS|REDUNDANCY|CREATIVE_WRITING")) lt.disableRule(r.getId());
            for (int i = me; i < todo.size(); i += n) {
                String[] p = todo.get(i).split("\t", 2); boolean clean = true;
                for (RuleMatch m : lt.check(p[1])) {
                    String w = p[1].substring(m.getFromPos(), m.getToPos()), id = m.getRule().getId();
                    if (skip.contains(w) || skip.contains(id) || skip.contains(id + " " + w)) continue;
                    clean = false; out.add(p[0] + " | " + p[1] + " | " + w + " | " + id + " > " + m.getSuggestedReplacements().stream().limit(3).toList());
                }
                if (clean) good.add(p[1]);
            } } catch (Exception e) { throw new RuntimeException(e); } }); t.start(); ts.add(t); }
        for (Thread t : ts) t.join();
        ok.addAll(good); Files.write(cache, ok);
        out.stream().sorted().forEach(System.out::println);
        System.out.println(all.size() + " cümle, " + todo.size() + " yeni denetlendi, " + out.size() + " bulgu");
    }
}
