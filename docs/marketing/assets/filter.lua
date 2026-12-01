-- Pandoc filter shared by the HTML (PDF) and DOCX builds.
local is_docx = FORMAT:match("docx")

function RawBlock(el)
  if el.format == "latex" and el.text:match("\\newpage") then
    if is_docx then
      return pandoc.RawBlock("openxml", '<w:p><w:r><w:br w:type="page"/></w:r></w:p>')
    end
    return pandoc.RawBlock("html", '<div class="pb"></div>')
  end
end

function Div(el)
  if is_docx and el.classes:includes("cover") then
    -- Word already shows the metadata title; keep only logo + text, then a page break.
    local out = {}
    for _, b in ipairs(el.content) do
      if b.t ~= "Header" then table.insert(out, b) end
    end
    table.insert(out, pandoc.RawBlock("openxml", '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'))
    return out
  end
  if is_docx and el.classes:includes("toc-static") then
    table.insert(el.content, pandoc.RawBlock("openxml", '<w:p><w:r><w:br w:type="page"/></w:r></w:p>'))
    return el.content
  end
end
