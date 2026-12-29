// Trust strip with counting numbers.
import { useContent } from "../content/index.js";
import { heading } from "../content/Editable.jsx";

export default function Trust() {
  const content = useContent();
  return (
    <>
      <section className="trust">
        <div className="wrap trust-row">
          {[1, 2, 3, 4].map((n) => {
            const value = content.texts[`stat${n}`];
            const [, count, suffix] = value.match(/^(\d[\d,]*)(.*)$/) || []; // "7,200+" counts up to 7,200
            return (
              <div key={n} data-reveal="up" style={n > 1 ? { "--rd": `.${n - 1}s` } : undefined}>
                <strong data-count={count?.replace(/,/g, "")} data-suffix={count && suffix} {...heading(content, `stat${n}`)}>{value}</strong>
                <span {...heading(content, `stat${n}Text`)}>{content.texts[`stat${n}Text`]}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
