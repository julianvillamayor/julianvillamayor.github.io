# Collections organised as _<collection>/<lang>/... (e.g. _courses/es/calculo/01-x.md) whose
# permalink uses :path would otherwise get the language folder in their URL
# (/teaching/es/calculo/01-x/). This hook removes that segment before jekyll-polyglot
# pairs translations by URL, so /teaching/calculo/01-x/ and /en/teaching/calculo/01-x/ match.
Jekyll::Hooks.register :site, :post_read, priority: :high do |site|
  languages = Array(site.config['languages'])
  next if languages.empty?

  lang_segment = %r{/(?:#{languages.map { |l| Regexp.escape(l) }.join('|')})/}

  site.collections.each_value do |collection|
    next if collection.label == 'posts'

    collection.docs.each do |doc|
      next unless doc.data['permalink'].to_s.empty?

      url = doc.url
      stripped = url.sub(lang_segment, '/')
      next if stripped == url

      doc.data['permalink'] = stripped
      doc.instance_variable_set(:@url, nil)
    end
  end
end
