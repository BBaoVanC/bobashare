(function() {
    const implementors = Object.fromEntries([["serde",[]],["serde_core",[]],["serde_urlencoded",[["impl&lt;'input, 'output, Target&gt; <a class=\"trait\" href=\"serde_core/ser/trait.SerializeSeq.html\" title=\"trait serde_core::ser::SerializeSeq\">SerializeSeq</a> for <a class=\"struct\" href=\"serde_urlencoded/ser/struct.SeqSerializer.html\" title=\"struct serde_urlencoded::ser::SeqSerializer\">SeqSerializer</a>&lt;'input, 'output, Target&gt;<div class=\"where\">where\n    Target: 'output + <a class=\"trait\" href=\"form_urlencoded/trait.Target.html\" title=\"trait form_urlencoded::Target\">UrlEncodedTarget</a>,</div>",0]]],["serde_wincode",[["impl&lt;W, C&gt; <a class=\"trait\" href=\"serde_core/ser/trait.SerializeSeq.html\" title=\"trait serde_core::ser::SerializeSeq\">SerializeSeq</a> for <a class=\"struct\" href=\"serde_wincode/struct.Serializer.html\" title=\"struct serde_wincode::Serializer\">Serializer</a>&lt;W, C&gt;<div class=\"where\">where\n    C: <a class=\"trait\" href=\"wincode/config/trait.Config.html\" title=\"trait wincode::config::Config\">Config</a>,\n    W: <a class=\"trait\" href=\"wincode/io/trait.Writer.html\" title=\"trait wincode::io::Writer\">Writer</a>,</div>",0]]]]);
    if (window.register_implementors) {
        window.register_implementors(implementors);
    } else {
        window.pending_implementors = implementors;
    }
})()
//{"start":59,"fragment_lengths":[12,18,557,579]}