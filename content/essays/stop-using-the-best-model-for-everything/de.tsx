import Code from '@/components/sections/Writing/code/Code';
import Ext from '../Ext';
import type { EssayMeta } from '../types';
import * as code from './code';
import References from './References';

export const meta: EssayMeta = {
  title: 'Hör auf, für alles das beste Modell zu nehmen:',
  subtitle: 'einen KI-Stack nach Kosten, Risiko und Komplexität entwerfen',
  dek: 'Das stärkste Modell hat genug zu tun. Es sollte nur nicht für alles zuständig sein.',
  lede: 'Warum nicht für jede KI-Aufgabe das beste Modell nehmen? Es sollte doch besser abschneiden, oder? Das stimmt, wenn man nur auf das Modell schaut. Aber ein KI-Workflow ist nicht nur das Modell.',
  description:
    'Ein KI-Workflow ist nicht nur das Modell. Dazu gehören Validierung, Wiederholungen, Budgets, Berechtigungen, Tools und echte Folgen, wenn etwas schiefgeht. Über den Entwurf eines KI-Stacks nach Kosten, Risiko und Komplexität.',
};

export default function Body() {
  return (
    <>
      <p>Warum nicht für jede KI-Aufgabe das beste Modell nehmen? Es sollte doch besser abschneiden, oder?</p>
      <p>
        Das stimmt, wenn man nur auf das Modell schaut. Aber ein KI-Workflow ist nicht nur das
        Modell. Dazu gehören auch Eingaben, Validierung, Wiederholungen, Budgets, Berechtigungen,
        Tools, Menschen, die das Ergebnis prüfen, und echte Folgen, wenn etwas schiefgeht.
      </p>
      <p>
        Stell dir vor, du baust eine Brücke. Du brauchst einen soliden Entwurf, eine
        Kostenschätzung, einen Prototyp, den Bau und Tests. Den besten Architekten zur Verfügung zu
        haben heißt nicht, dass er jede Zahl berechnen, jedes Material kaufen und jede Schraube
        prüfen sollte. Jeder Teil hat eine andere Rolle.
      </p>
      <p>
        Zum selben Schluss kam ich beim Bau von{' '}
        <Ext href="https://github.com/thettteus/workflow-execution-engine">WEE</Ext>, einer
        Workflow-Engine für Engineering-Prozesse.
      </p>
      <p>
        Der End-to-End-Workflow, den ich validiert habe, hat 21 Schritte. Sieben sind KI-Worker, die
        übrigen vierzehn deterministische Tools. Die Worker prüfen Code, finden relevante Dateien,
        schlagen Änderungen vor und kontrollieren das Ergebnis. WEE übernimmt Repository-Zugriff,
        Dateien, Tests, Wiederholungen, Branches, Artefakte, Budgets und den Pull-Request-Ablauf.
      </p>
      <p>
        Ich könnte mehr davon in Prompts verlagern und anfangs weniger Orchestrierungscode
        schreiben. Aber dann wäre die Ausführung später schwerer zu steuern und zu erklären.
      </p>
      <p>
        Ein fehlgeschlagener Test hat eine bekannte Menge nächster Schritte. Ein aufgebrauchtes
        Budget heißt: aufhören. Ungültige Ausgaben werden abgelehnt. Berechtigungen setzt die
        Anwendung durch.
      </p>
      <p>Über diese Dinge muss kein Agent nachdenken.</p>
      <p>
        Diese Unterscheidung hat auch verändert, wie ich über die Modellwahl denke.
        Ticket-Klassifizierung und eine Änderung über mehrere Dateien können beide ein LLM nutzen,
        haben aber unterschiedliche Fehlerarten, Validierungsanforderungen und Kosten, wenn sie
        scheitern. Beides an das stärkste verfügbare Modell zu schicken, ist meist eine
        Voreinstellung, keine Designentscheidung.
      </p>

      <h2>Der Preis pro Token ist nicht die echte Rechnung</h2>

      <p>Inferenz ist viel günstiger geworden.</p>
      <p>
        Der{' '}
        <Ext href="https://hai.stanford.edu/ai-index/2025-ai-index-report">
          Stanford AI Index 2025
        </Ext>{' '}
        berichtet, dass die Kosten für die Abfrage eines Modells mit GPT-3.5-Niveau auf MMLU zwischen
        November 2022 und Oktober 2024 von 20 $ auf 0,07 $ pro Million Tokens gefallen sind.
      </p>
      <p>
        Das ist ein Vergleich von Fähigkeiten, nicht die Preisgeschichte eines bestimmten Modells.
        Kleinere Modelle wurden besser, die Hardware wurde besser, und Inferenz wurde effizienter.
        Die Preislisten der Anbieter zeigen außerdem, dass Modelle derselben Generation sehr
        unterschiedliche Eingabe- und Ausgabekosten haben können.
      </p>
      <p>Trotzdem ist der Preis pro Token nicht die Zahl, die ich optimieren würde.</p>
      <p>
        Ein günstigeres Modell kann an der Validierung scheitern, es erneut versuchen, an ein
        stärkeres Modell eskalieren und trotzdem in einer menschlichen Prüfung landen. Am Ende kann
        der „günstige“ Weg mehr kosten und länger dauern. Wenn aber ein kleineres Modell eine klar
        abgegrenzte Aufgabe schon zuverlässig erledigt, ist ein Frontier-Modell nur überflüssige
        Kapazität.
      </p>
      <p>Die nützlichere Kennzahl sind die Kosten pro erfolgreich erledigter Aufgabe:</p>

      <Code snippet={code.costFormula} />

      <p>
        Eine <Ext href="https://arxiv.org/abs/2603.21389">Studie zur aufgabenspezifischen Effizienz</Ext>{' '}
        meldete 91,7 % Genauigkeit für Qwen2.5 0.5B bei der Klassifizierung von IMDB-Rezensionen.
        Die 72B-Version kam bei derselben Aufgabe auf 88,6 %. Bei mathematischem Denken schnitten
        die größeren Modelle in derselben Studie deutlich besser ab.
      </p>
      <p>
        Ich würde daraus nicht ableiten, dass kleinere Modelle besser sind. Das Ergebnis stützt eine
        engere Aussage: Wenn eine Aufgabe eng umrissen und schon gut gelöst ist, verbessert mehr
        allgemeine Fähigkeit das Ergebnis womöglich nicht.
      </p>
      <p>
        <Ext href="https://prismml.com/news/bonsai-27b">Bonsai 27B</Ext> von PrismML ist ein weiteres
        nützliches Beispiel. Es ist ein 1-Bit-Modell mit etwa 3,9 GB, und die{' '}
        <Ext href="https://huggingface.co/prism-ml/Bonsai-27B-mlx-1bit">veröffentlichten Ergebnisse</Ext>{' '}
        zeigen, dass es über 15 Benchmarks 89,5 % der Durchschnittspunktzahl des FP16-Modells behält.
      </p>
      <p>
        Ob dieser verbleibende Verlust zählt, ist eine Produktentscheidung. Ein kleines lokales
        Modell kann gut zu Offline-Software passen oder zu Workloads, bei denen Daten lokal bleiben
        müssen. Es ist wahrscheinlich nicht der richtige Kompromiss, wenn kleine Genauigkeitsverluste
        teure Abstimmungen in der Buchhaltung auslösen.
      </p>
      <p>
        Die Frage ist nicht „Ist dieses Modell günstig?“, sondern „Ist es günstig genug für diese
        Aufgabe, mit dieser Validierung und diesen Fehlerkosten?“
      </p>

      <h2>Zuerst die Teile ohne KI deterministisch machen</h2>

      <p>Bevor ich ein kleineres Modell wähle, prüfe ich, ob die Aufgabe überhaupt ein Modell braucht.</p>
      <p>
        Schema-Validierung, Berechtigungsprüfungen, deterministische Berechnungen, bekannte Abfragen
        und Zustandsübergänge sollten Software sein. Das ist ein Grund, warum WEE sieben KI-Worker und
        vierzehn deterministische Tools hat. Das Modell ist für Mehrdeutigkeit und Urteilsvermögen
        da; alles Vorhersehbare bleibt im Code.
      </p>
      <p>Das gibt Fehlern auch eine klare Bedeutung.</p>
      <p>
        Schlagen die Tests fehl, hat der Workflow einen Testfehler. Passt die Ausgabe nicht zum
        erwarteten Schema, hat er einen Validierungsfehler. Erreicht er sein Kostenlimit, stoppt er
        wegen der Richtlinie. Solche konkreten Ereignisse sind mir lieber als ein pauschaler Status
        „Agent fehlgeschlagen“.
      </p>
      <p>
        Sobald diese Trennung steht, muss das Routing anfangs nicht besonders clever sein. Es muss
        die Arbeit verstehen.
      </p>
      <p>Eine Bestellungsextraktion lässt sich so beschreiben:</p>

      <Code snippet={code.profileExtraction} />

      <p>Eine Änderung am Repository hat andere Anforderungen:</p>

      <Code snippet={code.profileRepoChange} />

      <p>
        Diese Aufgabendefinitionen gehören zum Produkt. Modellnamen werden sich ändern.{' '}
        <code>purchase_order_extraction</code> wird weiterhin ungefähr dasselbe bedeuten.
      </p>
      <p>
        Die Richtlinie kann dann Grenzen festlegen, die für die jeweilige Aufgabe sinnvoll sind:
        maximale Kosten, Latenz, Versuche und ob ein Mensch das Ergebnis freigeben muss. Eine Aufgabe
        erlaubt vielleicht 0,08 $, 12 Sekunden und zwei Versuche. Eine andere rechtfertigt 1,50 $,
        60 Sekunden, drei Versuche und eine menschliche Freigabe.
      </p>
      <p>Der Routing-Code kann einfach bleiben:</p>

      <Code snippet={code.router} />

      <p>
        Gelöster Code ist das nicht. Wiederholte Operationen, die Daten schreiben, werfen Fragen zur
        Idempotenz auf. Anbieterausfälle, Abbrüche, Rate Limits und Nebenläufigkeit brauchen eine
        eigene Behandlung.
      </p>
      <p>
        Aber die Grenze ist wichtig: Die Produktrichtlinie entscheidet, was akzeptabel ist, der
        Evaluator entscheidet, ob das Ergebnis bestanden hat, und der Inferenzanbieter führt das
        Modell aus. Wenn diese Verantwortlichkeiten getrennt bleiben, lässt sich das Modell später
        austauschen.
      </p>

      <h2>Das Ergebnis validieren, nicht die Zuversicht des Modells</h2>

      <p>
        Die selbst angegebene Zuversicht eines Modells würde ich nicht als Hauptgrund nehmen, ein
        Ergebnis anzunehmen oder zu eskalieren. Die Anwendung hat oft stärkere Belege.
      </p>
      <p>
        Eine Extraktion besteht ihr Schema oder nicht. Referenzierte IDs lassen sich prüfen. SQL lässt
        sich parsen und nur lesend ausführen. Code kann kompilieren, Tests durchlaufen und die
        statische Analyse bestehen. Eine Antwort auf Basis von Dokumenten lässt sich mit den zitierten
        Quellen abgleichen.
      </p>
      <p>
        Diese Prüfungen sind nicht perfekt, aber sie betreffen das Ergebnis, das das Produkt braucht.
        Für Aufgaben ohne objektive Prüfung ist ein Evaluierungsset mit repräsentativen Beispielen
        und menschlichen Kriterien immer noch nützlicher, als im Playground Ausgaben auszuprobieren,
        bis sich ein Modell stärker anfühlt.
      </p>
      <p>
        Forschung deutet darauf hin, dass Routing funktioniert, wenn es an die Qualität der Aufgabe
        gekoppelt ist. <Ext href="https://arxiv.org/abs/2305.05176">FrugalGPT</Ext> untersuchte
        Kaskaden, die Modelle nach Anfrage und geschätzter Antwortqualität auswählten. In einigen
        Experimenten erreichte es das beste Einzelmodell bei bis zu 98 % geringeren Kosten.
      </p>
      <p>
        <Ext href="https://proceedings.iclr.cc/paper_files/paper/2025/hash/5503a7c69d48a2f86fc00b3dc09de686-Abstract-Conference.html">
          RouteLLM
        </Ext>
        , veröffentlicht auf der ICLR 2025, nutzte Präferenzdaten, um zwischen einem stärkeren und
        einem günstigeren Modell zu routen. Die Autoren berichteten in den getesteten Szenarien mehr
        als eine Halbierung der Kosten ohne nennenswerten Qualitätsverlust.
      </p>
      <p>
        Diese Ergebnisse sind nützliche Belege. Eine Produktionsprognose für jedes System sind sie
        nicht.
      </p>
      <p>
        Wenn zum Beispiel <code>invoice_line_item_extraction</code> anfängt, so auszusehen:
      </p>

      <Code snippet={code.metricsGood} />

      <p>dann ist der kleinere Weg für diese Aufgabe wahrscheinlich die richtige Voreinstellung.</p>
      <p>
        Wenn <code>multi_file_bug_fix</code> so aussieht:
      </p>

      <Code snippet={code.metricsBad} />

      <p>
        dann ist es vor allem Zeremonie, mit dem günstigeren Modell anzufangen. Es kann einen
        niedrigeren Tokenpreis haben und trotzdem verlieren, sobald Wiederholungen und Eskalation
        mitzählen.
      </p>
      <p>Hier sollten Produktionsdaten das Architekturgefühl ersetzen.</p>
      <p>
        Ich will auch wissen, <em>warum</em> eine Aufgabe eskaliert ist. <code>schema_validation_failed</code>,{' '}
        <code>tool_call_failed</code>, <code>test_suite_failed</code>,{' '}
        <code>provider_timeout</code> und <code>human_review_required</code> sagen mir
        Unterschiedliches.
      </p>
      <p>
        Steigt die Eskalationsrate der Bestellungsextraktion von 4 % auf 18 %, habe ich einen
        Ansatzpunkt. Vielleicht hat sich der Prompt geändert. Vielleicht verhält sich der Anbieter
        anders. Vielleicht laden Kunden ein neues Format hoch. Vielleicht verursacht plötzlich ein
        einzelnes Feld die meisten Fehler.
      </p>
      <p>„Die KI-Ausgaben sind gestiegen“ reicht nicht, um zu handeln.</p>

      <h2>Das Modell sollte austauschbar sein</h2>

      <p>
        Ein gehostetes Frontier-Modell kann bei geringem Volumen wirtschaftlich völlig sinnvoll sein.
        Selbst-Hosting bringt GPU-Bereitstellung, Updates, Monitoring, ungenutzte Kapazität und
        Engineering-Zeit mit sich. Lokale Modelle können Datenschutz, Latenz oder Offline-Betrieb
        verbessern, schaffen aber Grenzen bei Speicher, Hardware-Kompatibilität, Verteilung, Updates
        und Akku.
      </p>
      <p>Diese Kosten gehören in dieselbe Entscheidung.</p>
      <p>
        Gartner{' '}
        <Ext href="https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models">
          sagt voraus, dass bis 2027
        </Ext>{' '}
        Organisationen kleine, aufgabenspezifische KI-Modelle mindestens dreimal so häufig nutzen
        werden wie allgemeine LLMs. Ich lese das als Prognose der Spezialisierung, nicht als Ende der
        großen Modelle.
      </p>
      <p>
        Damit das funktioniert, darf die Produktlogik nicht über die ganze Codebasis an Modellnamen
        hängen. Das Produkt sollte nach Fähigkeiten fragen:
      </p>

      <Code snippet={code.capabilities} />

      <p>
        Heute nutzt eine Fähigkeit vielleicht ein gehostetes Frontier-Modell. Später vielleicht ein
        kleineres API-Modell, ein lokales Modell oder deterministische Software.
      </p>
      <p>
        Für jeden Lauf will ich weiterhin Aufgabentyp, Richtlinien- und Prompt-Version,
        Modellversion, Eingabegröße, Kosten, Latenz, Validierungen, Wiederholungen,
        Eskalationsgrund und Endergebnis. Das reicht, um die meisten Entscheidungen zu erklären, wenn
        jemand verstehen muss, warum sich das System auf eine bestimmte Weise verhalten hat.
      </p>
      <p>
        Der Bau von WEE hat eine einfache Architekturvorliebe bestärkt: Software dort, wo das System
        Garantien geben kann. Modelle dort, wo die Aufgabe Urteilsvermögen braucht. Mehr Fähigkeit
        dort, wo die Aufgabe und die Kosten eines Fehlers es rechtfertigen.
      </p>
      <p className="article-close">
        Das stärkste Modell hat genug zu tun. Es sollte nur nicht für alles zuständig sein.
      </p>

      <hr />

      <References title="Quellen" />
    </>
  );
}
