require 'sinatra'
require 'json'
require 'time'

set :port, ENV.fetch('PORT', 3007)
set :bind, '0.0.0.0'

before do
  content_type :json
end

helpers do
  def api_response(data)
    { success: true, data: data }.to_json
  end

  def api_error(message)
    { success: false, error: message }.to_json
  end
end

get '/api' do
  api_response({ message: 'Hello from Ruby Sinatra!' })
end

get '/api/health' do
  api_response({
    status: 'ok',
    timestamp: Time.now.utc.iso8601
  })
end

not_found do
  status 404
  api_error('Not found')
end

error do
  status 500
  api_error('Internal server error')
end
