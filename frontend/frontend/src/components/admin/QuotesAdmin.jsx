const QuotesAdmin = ({ quotes, updateQuoteStatus, deleteQuote }) => {
  return (
    <div className="space-y-4">
      {quotes.map(quote => (
        <div key={quote._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition">
          {/* Contenu identique à avant */}
          <div className="p-6">
            {/* ... le même contenu que dans Admin original ... */}
          </div>
        </div>
      ))}
    </div>
  )
}

export default QuotesAdmin