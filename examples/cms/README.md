# CMS blog post

`post.html` is a post body the way a block-editor CMS stores and serves it: this one
follows WordPress's block markup (`wp-block-*` classes, `has-text-align-center`,
`wp-element-caption` and so on). The classes are left in on purpose. native ignores
them and styles the elements underneath, so a theme can drop native.css in without
touching the content.

`cover.svg` and `chart.svg` stand in for uploaded media.
