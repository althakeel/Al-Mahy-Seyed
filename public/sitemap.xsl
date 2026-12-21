<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet
  version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:sm="http://www.sitemaps.org/schemas/sitemap/0.9"
  exclude-result-prefixes="sm">

  <xsl:output method="html" encoding="UTF-8"/>

  <xsl:template match="/">
    <html lang="en">
      <head>
        <title>XML Sitemap | Almahy Legal Services</title>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <style>
          * { box-sizing: border-box; }

          body {
            margin: 0;
            background: #f5f3ef;
            color: #241a17;
            font-family: Arial, sans-serif;
            line-height: 1.6;
          }

          header {
            background: #211714;
            color: white;
            padding: 48px 6%;
            border-bottom: 4px solid #b38d42;
          }

          .brand {
            color: #d4b36c;
            font-size: 13px;
            font-weight: bold;
            letter-spacing: 3px;
          }

          h1 {
            font-family: Georgia, serif;
            font-size: 42px;
            margin: 12px 0;
          }

          header p {
            color: #ddd4c9;
            margin: 0;
          }

          main {
            max-width: 1500px;
            margin: 32px auto;
            padding: 0 24px;
          }

          .summary {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 24px;
          }

          .stat {
            flex: 1;
            min-width: 150px;
            padding: 22px;
            background: white;
            border: 1px solid #e4ded4;
            border-top: 3px solid #b38d42;
            border-radius: 6px;
          }

          .stat strong {
            display: block;
            font-size: 30px;
            color: #987534;
          }

          .table-wrap {
            overflow-x: auto;
            background: white;
            border: 1px solid #e4ded4;
            border-radius: 6px;
          }

          table {
            width: 100%;
            border-collapse: collapse;
            font-size: 13px;
          }

          th {
            background: #211714;
            color: white;
            text-align: left;
            padding: 16px;
            white-space: nowrap;
          }

          td {
            padding: 14px 16px;
            border-bottom: 1px solid #eee9e1;
          }

          tr:nth-child(even) {
            background: #faf8f4;
          }

          tr:hover {
            background: #f2ece0;
          }

          a {
            color: #876326;
            text-decoration: none;
            overflow-wrap: anywhere;
          }

          a:hover {
            text-decoration: underline;
          }

          .nowrap {
            white-space: nowrap;
          }

          footer {
            text-align: center;
            color: #756c64;
            padding: 32px;
            font-size: 13px;
          }

          @media (max-width: 600px) {
            h1 { font-size: 32px; }
            header { padding: 32px 20px; }
            main { padding: 0 12px; }
            td, th { padding: 12px; }
          }
        </style>
      </head>

      <body>
        <header>
          <div class="brand">ALMAHY LEGAL SERVICES</div>
          <h1>XML Sitemap</h1>
          <p>English and Arabic website pages</p>
        </header>

        <main>
          <div class="summary">
            <div class="stat">
              <strong>
                <xsl:value-of select="count(sm:urlset/sm:url)"/>
              </strong>
              Total URLs
            </div>

            <div class="stat">
              <strong>2</strong>
              Languages
            </div>

            <div class="stat">
              <strong>XML</strong>
              Sitemap Format
            </div>
          </div>

          <p>
            This sitemap helps search engines discover the
            public pages and articles of Almahy Legal Services.
          </p>

          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>Page URL</th>
                  <th>Language</th>
                  <th>Last Modified</th>
                  <th>Frequency</th>
                  <th>Priority</th>
                </tr>
              </thead>

              <tbody>
                <xsl:for-each select="sm:urlset/sm:url">
                  <tr>
                    <td>
                      <xsl:value-of select="position()"/>
                    </td>

                    <td>
                      <a href="{sm:loc}">
                        <xsl:value-of select="sm:loc"/>
                      </a>
                    </td>

                    <td class="nowrap">
                      <xsl:choose>
                        <xsl:when test="contains(sm:loc, 'almahy.com/ar')">
                          Arabic
                        </xsl:when>
                        <xsl:otherwise>English</xsl:otherwise>
                      </xsl:choose>
                    </td>

                    <td class="nowrap">
                      <xsl:choose>
                        <xsl:when test="sm:lastmod">
                          <xsl:value-of select="substring(sm:lastmod, 1, 10)"/>
                        </xsl:when>
                        <xsl:otherwise>-</xsl:otherwise>
                      </xsl:choose>
                    </td>

                    <td>
                      <xsl:value-of select="sm:changefreq"/>
                    </td>

                    <td>
                      <xsl:value-of select="sm:priority"/>
                    </td>
                  </tr>
                </xsl:for-each>
              </tbody>
            </table>
          </div>
        </main>

        <footer>
          Almahy Legal Services |
          <a href="https://www.almahy.com">
            www.almahy.com
          </a>
        </footer>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>